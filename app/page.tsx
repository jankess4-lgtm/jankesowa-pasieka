import ShippingNote from "@/components/ShippingNote";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getHomepageFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Leaf, Award, Users, Heart } from "lucide-react";
import Image from "next/image";
import HowToShop from "@/components/HowToShop";
import PasiekaGallery from "@/components/PasiekaGallery";
import GoogleReviews from "@/components/GoogleReviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { GOOGLE_WRITE_REVIEW_URL, GOOGLE_PROFILE_URL } from "@/lib/google-profile";
import HoneyScale from "@/components/HoneyScale";
import GiftSection from "@/components/GiftSection";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { getHoneyScale } from "@/lib/honey-scale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Refresh homepage (and Places reviews) at most once per day when API is configured. */
export const revalidate = 86400;

const featuredProducts = getHomepageFeaturedProducts();
const honeyScale = getHoneyScale();

const GOOGLE_REVIEW_URL = GOOGLE_WRITE_REVIEW_URL;

const benefits = [
  {
    icon: Leaf,
    title: "Nadwiślańskie Kujawy",
    desc: "Bogata baza pożytkowa: łąki, zadrzewienia, rzepak, lipy, akacje, gryka i późna spadź. Czyste powietrze z dala od przemysłu.",
  },
  {
    icon: Award,
    title: "Wirowany na zimno",
    desc: "Miód zbierany wyłącznie z dojrzałych plastrów. Bez pasteryzacji i mieszania — zachowuje wszystkie naturalne enzymy.",
  },
  {
    icon: Users,
    title: "Rodzinna pasieka",
    desc: "Mała, rodzinna skala produkcji. Ręcznie rozlewany miód z troską o najwyższą jakość i dobrostan pszczół.",
  },
  {
    icon: Heart,
    title: "Naturalne metody",
    desc: "Bez antybiotyków i syntetycznych środków. Weterynaryjny numer identyfikacyjny i nadzór Powiatowego Lekarza Weterynarii.",
  },
];

export default async function HomePage() {
  const googleReviews = await getGoogleReviews();

  return (
    <div className="bg-[#fbf7f0]">
      <section className="relative isolate overflow-hidden bg-[#140c05] text-[#fbf7f0]">
        <Image
          src="/images/pasieka/ramka-miod-hero.webp"
          alt="Ramka z zasklepionym i płynnym miodem oraz pszczołami z Jankesowej Pasieki"
          fill
          className="object-cover object-[65%_50%]"
          sizes="100vw"
          quality={70}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140c05]/70 via-[#140c05]/65 to-[#140c05]/90 md:bg-gradient-to-r md:from-[#140c05] md:via-[#140c05]/85 md:to-[#140c05]/15" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:py-28">
          <div className="max-w-xl">
            <div className="hero-rise text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#f0a81c]">
              Jankesowa Pasieka · Topolno · od 2019
            </div>
            <h1 className="hero-rise mt-4 font-serif text-[38px] sm:text-6xl leading-[1.05] tracking-tight" style={{ animationDelay: "0.08s" }}>
              Miód prosto z pasieki na Kujawach
            </h1>
            <p className="hero-rise mt-5 text-base sm:text-lg leading-relaxed text-[#eadfca]" style={{ animationDelay: "0.16s" }}>
              Rodzinna pasieka znad Wisły. Miód wirujemy na zimno i rozlewamy ręcznie, bez pasteryzacji i bez pośredników.
            </p>
            <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.24s" }}>
              <a
                href="#oferta"
                className="inline-flex items-center justify-center rounded-md bg-[#d98a12] px-8 py-3.5 text-base font-medium text-[#140c05] shadow-lg transition hover:bg-[#f0a81c]"
              >
                Zobacz nasze miody
              </a>
              <a
                href="#skala-miodow"
                className="inline-flex items-center justify-center rounded-md border border-[#fbf7f0]/40 px-8 py-3.5 text-base font-medium text-[#fbf7f0] transition hover:border-[#f0a81c] hover:text-[#f0a81c]"
              >
                Skala barw miodów
              </a>
            </div>
            <div className="hero-rise mt-7 flex flex-nowrap items-center whitespace-nowrap gap-x-1.5 min-[400px]:gap-x-2.5 sm:gap-x-4 text-[9px] min-[360px]:text-[10px] min-[400px]:text-[11px] sm:text-xs uppercase tracking-[0.06em] min-[400px]:tracking-[0.12em] sm:tracking-[0.16em] text-[#eadfca]/85" style={{ animationDelay: "0.32s" }}>
              <span>Ręcznie</span>
              <span className="text-[#f0a81c]" aria-hidden>•</span>
              <span>Bez pasteryzacji</span>
              <span className="text-[#f0a81c]" aria-hidden>•</span>
              <span>Bez pośredników</span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-[#e6d9c3] bg-[#fbf7f0] py-4">
        <ul className="max-w-6xl mx-auto px-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[11px] sm:text-sm text-brand-brown/80 tracking-wide md:flex md:flex-wrap md:justify-center md:items-center md:gap-0 md:tracking-wider">
          {["RODZINNA PASIEKA", "NATURALNY WOSK", "BEZ CUKRU DODANEGO", "KUJAWY NAD WIŚLĄ"].map((label, i) => (
            <li key={label} className="flex items-center gap-2 min-w-0 md:px-1">
              {i > 0 && (
                <span className="hidden md:inline text-brand-gold px-3" aria-hidden>
                  •
                </span>
              )}
              <span className="md:hidden w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" aria-hidden />
              <span className="leading-snug">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <section id="oferta" className="scroll-mt-28 bg-[#fbf7f0] py-12 sm:py-16 border-b border-brand-brown/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-5">
            <div>
              <div className="uppercase text-xs tracking-[0.2em] text-[#9a5b08] mb-1">Dostępne teraz</div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2a1a0a] tracking-tight">Miody i zestawy</h2>
              <p className="mt-2 text-sm text-[#374151] max-w-xl">
                Zestaw trzech dużych słoików 1,2 kg za 135 zł zamiast 150 zł — oszczędzasz 15 zł, a wysyłka jest darmowa.
                Są też zestawy dwóch dużych słoików za 95 zł i trzech małych za 80 zł – w obu wysyłka jest już darmowa.
              </p>
            </div>
            <Link href="/produkty" className="hidden md:block text-sm font-medium text-brand-gold hover:underline">
              Zobacz całą ofertę →
            </Link>
          </div>

          <ShippingNote className="mb-6" />

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link href="/produkty">
              <Button variant="outline">Zobacz pełną ofertę</Button>
            </Link>
          </div>

        </div>
      </section>

      <section id="skala-miodow" className="scroll-mt-28 bg-[#1c1208] py-14 sm:py-20 text-[#fbf7f0]">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <div className="text-center">
              <div className="uppercase text-xs tracking-[0.2em] text-[#f0a81c] mb-2">Od jasnego do ciemniejszego</div>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">Skala barw naszych miodów</h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#e9dcc4]">
                Kolor miodu zależy od kwiatów, z których pszczoły zbierają nektar. Poniżej miody, które mamy teraz w sprzedaży.
                Kliknij odmianę, żeby poznać ją bliżej.
              </p>
            </div>
            <HoneyScale items={honeyScale} />
          </Reveal>
        </div>
      </section>

      <GiftSection />

      <section className="bg-[#F5EDE4] py-12 sm:py-14 border-b border-brand-brown/10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-4 text-xs uppercase tracking-[0.2em] text-[#9a5b08]">Dodatek z naszej pasieki</div>
            <Link
              href="/produkty#swiece"
              className="grid md:grid-cols-2 gap-0 bg-[#F5EDE4] border border-brand-brown/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[5/4] min-h-[220px]">
                <Image
                  src="/images/swiece/swiece-wszystkie-5x4-foto.webp"
                  alt="Ręcznie odlewane świece z wosku pszczelego z Jankesowej Pasieki"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-7 sm:p-9 flex flex-col justify-center">
                <div className="uppercase text-xs tracking-[2px] text-brand-gold mb-2">Z NASZEJ PASIEKI</div>
                <h2 className="font-serif text-3xl text-brand-brown tracking-tight mb-3">Świece z wosku pszczelego</h2>
                <p className="text-sm leading-relaxed text-[#374151] mb-4">
                  Ręcznie odlewane z naszego wosku, z pasieki w Topolnie na Kujawach. Wliczają się do darmowej wysyłki od 60 zł.
                </p>
                <span className="text-sm font-medium text-brand-gold">Zobacz świece →</span>
              </div>
            </Link>
          </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <div className="text-center mb-10">
          <div className="section-divider mb-4" />
          <h2 className="font-serif text-4xl text-brand-brown tracking-tight">Dlaczego wybierają nas</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-brand-creamDark group">
              <div className="w-12 h-12 rounded-xl bg-brand-cream flex items-center justify-center mb-5 group-hover:bg-brand-gold/10 transition">
                <b.icon className="w-6 h-6 text-brand-green" />
              </div>
              <h3 className="font-serif text-xl mb-2.5 text-brand-brown">{b.title}</h3>
              <p className="text-sm leading-relaxed text-[#374151]">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <HowToShop />

      <PasiekaGallery />

      <GoogleReviews
        profileUrl={GOOGLE_PROFILE_URL}
        reviewUrl={GOOGLE_REVIEW_URL}
        reviews={googleReviews.reviews}
        rating={googleReviews.rating}
        userRatingCount={googleReviews.userRatingCount}
        source={googleReviews.source}
      />

      <Faq />

      <section className="bg-[#140c05] text-[#fbf7f0] py-16 sm:py-20">
        <div className="max-w-xl mx-auto text-center px-6">
          <h2 className="font-serif text-4xl tracking-tight mb-4">Chcesz poznać pełną ofertę?</h2>
          <p className="text-white/80 mb-8">W naszej pasiece znajdziesz najwyższej jakości miody oraz wyjątkowe produkty pszczele z kujawskich terenów nadwiślańskich.</p>
          <Link href="/produkty">
            <Button variant="primary" size="lg" className="!bg-[#d98a12] !text-[#140c05] hover:!bg-[#f0a81c]">Przeglądaj miody i produkty</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
