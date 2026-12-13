import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";
import { decrementStock } from "@/lib/inventory";
import { scheduleReviewRequestEmail } from "@/lib/review-request";
import { sendOrderConfirmationEmail } from "@/lib/order-confirmation";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

const resend = new Resend(process.env.RESEND_API_KEY!);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error("❌ Webhook signature verification failed:", err.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id);

    const orderInfo = {
      orderId: session.metadata?.orderRef || session.id.slice(-8).toUpperCase(),
      customerName: session.customer_details?.name || 
                   session.shipping_details?.name || 
                   session.metadata?.customer_name || 
                   "Nie podano",
      customerEmail: session.customer_details?.email || 
                     session.customer_email || 
                     "Brak",
      customerPhone: session.metadata?.customer_phone || 
                     session.customer_details?.phone || 
                     "Brak",
      totalAmount: (session.amount_total || 0) / 100,
      deliveryMethod: session.metadata?.delivery_method || "Nie określono",
      parcelLocker: session.metadata?.parcel_locker,
      address: session.shipping_details?.address 
        ? `${session.shipping_details.address.line1 || ''}, ${session.shipping_details.address.postal_code || ''} ${session.shipping_details.address.city || ''}`
        : null,
      discountCode: session.metadata?.discount_code || null,
      trafficSource: session.metadata?.traffic_source || null,
      trafficReferrer: session.metadata?.traffic_referrer || null,
      trafficLanding: session.metadata?.traffic_landing || null,
      discountAmount: (session.total_details?.amount_discount || 0) / 100,
      // z kodem rabatowym dostawa jest opcją wysyłki Stripe, a nie pozycją
      shippingOptionAmount: (session.shipping_cost?.amount_total || 0) / 100,
      products: lineItems.data.map(item => ({
        name: item.description || "Produkt",
        quantity: item.quantity || 1,
        amount: (item.amount_subtotal ?? item.amount_total ?? 0) / 100
      }))
    };

    console.log("✅ NOWE ZAMÓWIENIE OTRZYMANE:", JSON.stringify(orderInfo, null, 2));

    try {
      if (session.payment_status === "paid" && session.metadata?.stock) {
        await decrementStock(session.id, JSON.parse(session.metadata.stock));
      }
    } catch (e) {
      console.error("❌ BŁĄD aktualizacji stanów:", e);
    }

    await sendAdminEmail(orderInfo);
    await sendAdminSMS(orderInfo);

    // Potwierdzenie dla klienta (sklep). Nie zastępuje potwierdzenia płatności ze Stripe.
    try {
      await sendOrderConfirmationEmail(orderInfo, { sessionId: session.id });
    } catch (confirmErr) {
      console.error("Potwierdzenie zamówienia dla klienta nie zostało wysłane:", confirmErr);
    }

    // Prośba o opinię Google — domyślnie tylko log, bez wysyłki.
    // Włączenie: REVIEW_REQUEST_LIVE=true (klienci) albo REVIEW_REQUEST_TEST=true
    // (wyłącznie na jankesowa.pasieka@gmail.com). Harmonogram: +7 dni (Resend scheduledAt).
    try {
      const reviewEmail =
        orderInfo.customerEmail && orderInfo.customerEmail !== "Brak"
          ? orderInfo.customerEmail
          : "";
      const reviewName =
        orderInfo.customerName && orderInfo.customerName !== "Nie podano"
          ? orderInfo.customerName
          : undefined;
      await scheduleReviewRequestEmail({
        sessionId: session.id,
        customerEmail: reviewEmail,
        customerName: reviewName,
      });
    } catch (reviewErr) {
      console.error("Prośba o opinię nie została zaplanowana:", reviewErr);
    }
  }

  return NextResponse.json({ received: true });
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Email
async function sendAdminEmail(order: any) {
  try {
    const productsHtml = order.products.map((p: any) => 
      `<li>${p.quantity} × ${p.name} — ${p.amount} zł</li>`
    ).join('');

    await resend.emails.send({
      from: "Jankesowa Pasieka <zamowienia@jankesowapasieka.pl>",
      to: "jankesowa.pasieka@gmail.com",
      replyTo: "kontakt@jankesowapasieka.pl",
      subject: `Nowe zamówienie #${order.orderId} — ${order.totalAmount} zł`,
      html: `
        <h2>Nowe zamówienie w Jankesowej Pasiece</h2>
        <p><strong>Numer zamówienia:</strong> ${order.orderId}</p>
        <p><strong>Data:</strong> ${new Date().toLocaleString('pl-PL')}</p>
        
        <h3>Dane klienta</h3>
        <ul>
          <li><strong>Imię i nazwisko:</strong> ${order.customerName}</li>
          <li><strong>Email:</strong> ${order.customerEmail}</li>
          <li><strong>Telefon:</strong> ${order.customerPhone}</li>
        </ul>
        
        <h3>Zamówione produkty</h3>
        <ul>${productsHtml}</ul>
        ${order.shippingOptionAmount > 0 ? `<p><strong>Dostawa:</strong> ${order.shippingOptionAmount} zł</p>` : ''}
        ${order.discountAmount > 0 ? `<p><strong>Rabat${order.discountCode ? ` (kod ${order.discountCode})` : ''}:</strong> −${order.discountAmount.toFixed(2).replace('.', ',')} zł</p>` : ''}
        
        <h3>Razem do zapłaty: <strong>${order.totalAmount} zł</strong></h3>
        
        <h3>Dostawa</h3>
        <p><strong>Metoda:</strong> ${order.deliveryMethod === "parcel" ? "Paczkomat InPost" : order.deliveryMethod}</p>
        ${order.parcelLocker ? `<p><strong>Paczkomat:</strong> ${order.parcelLocker}</p>` : ''}
        ${order.address ? `<p><strong>Adres:</strong> ${order.address}</p>` : ''}
        ${order.trafficSource ? `<p><strong>Źródło wejścia:</strong> ${escapeHtml(order.trafficSource)}${order.trafficReferrer ? ` (${escapeHtml(order.trafficReferrer)})` : ''}${order.trafficLanding ? `, strona wejścia: ${escapeHtml(order.trafficLanding)}` : ''}</p>` : ''}
        
        <hr>
        <p>Szczegóły zamówienia znajdziesz w <a href="https://dashboard.stripe.com">Stripe Dashboard</a>.</p>
      `,
    });

    console.log(`📧 Email wysłany pomyślnie!`);
  } catch (error: any) {
    console.error("❌ BŁĄD EMAIL:", error.message);
  }
}

// SMS do Ciebie
async function sendAdminSMS(order: any) {
  try {
    const message = `Nowe zam. #${order.orderId} - ${order.totalAmount}zł od ${order.customerName}. Paczkomat: ${order.parcelLocker || 'kurier'}.`;

    const response = await fetch('https://api.smsapi.pl/sms.do', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Bearer ${process.env.SMSAPI_TOKEN}`,
      },
      body: new URLSearchParams({
        from: 'Jankesowa',
        to: '48514070298',
        message: message,
        format: 'json'
      })
    });

    const data = await response.json();
    console.log("📱 SMS wysłany:", data);
  } catch (error) {
    console.error("❌ BŁĄD SMS:", error);
  }
}