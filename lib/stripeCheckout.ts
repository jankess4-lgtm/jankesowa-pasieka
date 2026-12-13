import { loadStripe } from "@stripe/stripe-js";
import { CartItem } from "./types";
import { getAdsClickIds } from "./ads-click-ids";
import { getStoredConsent } from "./consent";
import { getTrafficAttribution } from "./traffic-source";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export interface CheckoutCustomerData {
  fullName: string;
  phone: string;
  email: string;
  // For address delivery
  street?: string;
  postalCode?: string;
  city?: string;
  // For parcel locker
  parcelLocker?: string;
}

export async function startStripeCheckout(
  items: CartItem[] | any[],
  customerData?: CheckoutCustomerData & { deliveryMethod: 'address' | 'parcel' | 'pickup' },
  discountCode?: string
) {
  if (!items || items.length === 0) {
    throw new Error("Koszyk jest pusty");
  }

  const res = await fetch("/api/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
        unit: item.unit,
      })),
      customer: customerData,
      ...(discountCode ? { discountCode } : {}),
      clickIds: getAdsClickIds(getStoredConsent() === "granted"),
      trafficSource: getTrafficAttribution(),
    }),
  });

  const data = await res.json();

  if (!res.ok || !data.sessionId) {
    const err: Error & { invalidCode?: boolean; reason?: string } = new Error(
      data.error || "Nie udało się utworzyć sesji płatności"
    );
    err.invalidCode = !!data.invalidCode;
    err.reason = data.reason;
    throw err;
  }

  const stripe = await stripePromise;
  if (!stripe) {
    throw new Error("Nie udało się załadować Stripe");
  }

  const { error } = await stripe.redirectToCheckout({ sessionId: data.sessionId });
  if (error) {
    throw error;
  }
}
