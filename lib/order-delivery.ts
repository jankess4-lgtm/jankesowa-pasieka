type DeliveryAddress = {
  line1?: string | null;
  line2?: string | null;
  postal_code?: string | null;
  city?: string | null;
};

type DeliveryPaymentIntent = {
  metadata?: Record<string, string> | null;
  shipping?: {
    phone?: string | null;
    address?: DeliveryAddress | null;
  } | null;
};

type DeliverySession = {
  metadata?: Record<string, string> | null;
  payment_intent?: string | DeliveryPaymentIntent | null;
  customer_details?: { phone?: string | null } | null;
  shipping_details?: { address?: DeliveryAddress | null } | null;
};

type Parts = { street: string; postalCode: string; city: string };

function clean(value?: string | null): string {
  return (value || "").trim();
}

function fromMetadata(meta?: Record<string, string> | null): Parts {
  return {
    street: clean(meta?.shipping_street),
    postalCode: clean(meta?.shipping_postal_code),
    city: clean(meta?.shipping_city),
  };
}

function fromAddress(address?: DeliveryAddress | null): Parts {
  return {
    street: [clean(address?.line1), clean(address?.line2)].filter(Boolean).join(", "),
    postalCode: clean(address?.postal_code),
    city: clean(address?.city),
  };
}

function complete(parts: Parts): boolean {
  return Boolean(parts.street && parts.postalCode && parts.city);
}

function merge(primary: Parts, fallback: Parts): Parts {
  return {
    street: primary.street || fallback.street,
    postalCode: primary.postalCode || fallback.postalCode,
    city: primary.city || fallback.city,
  };
}

function format(parts: Parts): string {
  return [parts.street, [parts.postalCode, parts.city].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", ");
}

function phone(...values: (string | null | undefined)[]): string {
  return values.map(clean).find((value) => value && value !== "Brak") || "";
}

export function deliveryDetailsLines(order: {
  deliveryMethod?: string | null;
  parcelLocker?: string | null;
  address?: string | null;
  customerPhone?: string | null;
}): string[] | null {
  let first: string;
  if (order.deliveryMethod === "address") {
    first = `Kurier – adres: ${clean(order.address) || "brak danych"}`;
  } else if (order.deliveryMethod === "parcel") {
    first = `Paczkomat: ${clean(order.parcelLocker) || "nie podano"}`;
  } else {
    return null;
  }
  const customerPhone = phone(order.customerPhone);
  return [first, ...(customerPhone ? [`Telefon: ${customerPhone}`] : [])];
}

export async function resolveOrderDelivery(
  session: DeliverySession,
  retrievePaymentIntent: (id: string) => Promise<DeliveryPaymentIntent>
) {
  const legacyAddress = session.shipping_details?.address
    ? `${session.shipping_details.address.line1 || ""}, ${session.shipping_details.address.postal_code || ""} ${session.shipping_details.address.city || ""}`
    : null;

  let method = clean(session.metadata?.delivery_method);
  let parts = fromMetadata(session.metadata);
  let paymentIntent: DeliveryPaymentIntent | null = null;
  const existingPhone =
    session.metadata?.customer_phone || session.customer_details?.phone || "Brak";

  const needsFallback =
    !method ||
    (method === "address" && (!complete(parts) || !phone(existingPhone))) ||
    (method === "parcel" && !clean(session.metadata?.parcel_locker));

  if (needsFallback && session.payment_intent) {
    try {
      paymentIntent =
        typeof session.payment_intent === "string"
          ? await retrievePaymentIntent(session.payment_intent)
          : session.payment_intent;
    } catch (error) {
      console.error(
        "Nie udało się pobrać danych dostawy z PaymentIntent:",
        error instanceof Error ? error.message : error
      );
    }
  }

  const newerSession = session as DeliverySession & {
    collected_information?: {
      shipping_details?: { address?: DeliveryAddress | null } | null;
    } | null;
  };

  if (!method) {
    method = clean(paymentIntent?.metadata?.delivery_method);
    if (
      !method &&
      (format(parts) ||
        format(fromMetadata(paymentIntent?.metadata)) ||
        format(fromAddress(paymentIntent?.shipping?.address)))
    ) {
      method = "address";
    }
  }

  let address = legacyAddress;
  if (method === "address") {
    parts = merge(parts, fromMetadata(paymentIntent?.metadata));
    parts = merge(parts, fromAddress(paymentIntent?.shipping?.address));
    parts = merge(parts, fromAddress(session.shipping_details?.address));
    parts = merge(parts, fromAddress(newerSession.collected_information?.shipping_details?.address));
    address = format(parts) || null;
  }

  const customerPhone =
    !phone(existingPhone) && (method === "address" || method === "parcel")
      ? phone(paymentIntent?.metadata?.customer_phone, paymentIntent?.shipping?.phone) || "Brak"
      : existingPhone;

  return {
    deliveryMethod: method || "Nie określono",
    parcelLocker:
      method === "parcel"
        ? clean(session.metadata?.parcel_locker) ||
          clean(paymentIntent?.metadata?.parcel_locker) ||
          session.metadata?.parcel_locker
        : session.metadata?.parcel_locker,
    address,
    customerPhone,
  };
}
