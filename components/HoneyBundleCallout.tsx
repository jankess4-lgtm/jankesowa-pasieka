import Link from "next/link";
import { ArrowRight, PackageCheck } from "lucide-react";
import { products, getVisibleBundleSale } from "@/lib/products";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";

const THREE_JARS_BUNDLE_ID = 23;

export default function HoneyBundleCallout() {
  const bundle = products.find((p) => p.id === THREE_JARS_BUNDLE_ID);
  if (!bundle || !bundle.slug || bundle.available === false) return null;

  const sale = getVisibleBundleSale(bundle.id);
  const price = sale ? sale.price : bundle.price;
  const regularPrice = sale ? sale.regularPrice : null;
  const savings = sale ? sale.savings : null;

  return (
    <div
      className="rounded-2xl border border-brand-gold/50 bg-brand-gold/10 p-4 text-brand-brown"
      aria-label="Zestaw 3 dużych słoików miodu"
    >
      <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9a5b08]">
        <PackageCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Darmowa wysyłka od {FREE_SHIPPING_THRESHOLD} zł · najczęstszy wybór</span>
      </div>

      <p className="mt-1.5 font-serif text-lg sm:text-xl leading-snug text-brand-brown">
        Zestaw 3 dużych słoików — {price} zł
        {regularPrice && (
          <span className="ml-1.5 text-sm font-sans text-brand-brown/60 line-through">
            {regularPrice} zł
          </span>
        )}
      </p>

      <p className="mt-1 text-xs sm:text-sm text-brand-brown/80 leading-relaxed">
        {savings ? `Oszczędzasz ${savings} zł` : "Korzystniejsza cena"}, sam wybierasz 3 odmiany
        po 1,2 kg, a wysyłkę masz gratis.
      </p>

      <Link
        href={`/produkty/${bundle.slug}`}
        className="mt-3 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-brown px-4 py-2.5 text-sm font-medium text-[#fbf7f0] hover:bg-brand-brown/90 transition-colors"
      >
        <span>Zobacz zestaw 3 słoików</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </Link>
    </div>
  );
}
