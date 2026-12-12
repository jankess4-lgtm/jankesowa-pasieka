import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { products, isProductListedAsAvailable } from "@/lib/products";
import ChristmasGiftLink from "@/components/ChristmasGiftLink";
import Reveal from "@/components/Reveal";

const GIFT_SETS: { id: number; title: string; line: string }[] = [
  { id: 22, title: "Zestaw świąteczny", line: "3 małe słoiki miodu w pudełku z kokardą" },
  { id: 21, title: "Zestaw 3 małych słoików", line: "3 × 350 ml, odmiany wybierasz sam" },
  { id: 20, title: "Zestaw 2 dużych słoików", line: "2 × 1,2 kg, odmiany wybierasz sam" },
  { id: 23, title: "Zestaw 3 dużych słoików", line: "3 × 1,2 kg zamiast 150 zł, odmiany wybierasz sam" },
];

const MAIL_SUBJECT = encodeURIComponent("Słoiczki z miodem na wesele / dla firmy – zapytanie");

export default function GiftSection() {
  const sets = GIFT_SETS.map((g) => ({ ...g, product: products.find((p) => p.id === g.id) })).filter(
    (g) => g.product && g.product.slug && isProductListedAsAvailable(g.product)
  );
  if (sets.length === 0) return null;

  return (
    <section id="prezenty" className="scroll-mt-28 bg-[#fbf7f0] py-14 sm:py-20 border-b border-brand-brown/10">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="max-w-2xl">
            <div className="uppercase text-xs tracking-[0.2em] text-[#9a5b08] mb-2">Na prezent</div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2a1a0a] tracking-tight">Miód pod choinkę</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4b3a28]">
              Naturalny miód w szklanym słoiku to spokojny, praktyczny prezent. W każdym zestawie sam wybierasz odmiany,
              a wysyłka jest darmowa.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sets.map(({ id, title, line, product }) => (
              <li key={id}>
                <Link
                  href={`/produkty/${product!.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6d9c3] bg-white transition hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] bg-[#f4ecde]">
                    <Image
                      src={product!.image}
                      alt={product!.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    {product!.badgeText && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#140c05]/85 px-3 py-1 text-[11px] tracking-wide text-[#f0a81c]">
                        {product!.badgeText}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl text-[#2a1a0a] group-hover:text-[#9a5b08] transition-colors">{title}</h3>
                    <p className="mt-1 text-sm text-[#5a4936]">{line}</p>
                    <div className="mt-auto flex items-end justify-between pt-4">
                      <span className="text-2xl font-semibold tabular-nums text-[#2a1a0a]">{product!.price} zł</span>
                      <span className="text-sm font-medium text-[#9a5b08]">Zobacz zestaw →</span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-8">
          <div className="flex flex-col gap-4 rounded-2xl bg-[#1c1208] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl sm:text-2xl text-[#fbf7f0]">Wesele, firma, większa okazja?</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcc4]">
                Szukasz słoiczków z miodem na prezenty dla gości albo kontrahentów, może z własną etykietą? Napisz do nas,
                sprawdzimy razem, co da się przygotować i w jakim terminie.
              </p>
            </div>
            <a
              href={`mailto:kontakt@jankesowapasieka.pl?subject=${MAIL_SUBJECT}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#d98a12] px-5 py-3 text-sm font-medium text-[#140c05] transition hover:bg-[#f0a81c]"
            >
              <Mail className="h-4 w-4" aria-hidden />
              kontakt@jankesowapasieka.pl
            </a>
          </div>
        </Reveal>

        <ChristmasGiftLink />
      </div>
    </section>
  );
}
