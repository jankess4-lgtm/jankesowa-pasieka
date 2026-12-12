import { ChevronDown } from "lucide-react";
import TrustSignals from "@/components/TrustSignals";
import Reveal from "@/components/Reveal";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COURIER, SHIPPING_PARCEL } from "@/lib/shipping";

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Dlaczego miód krystalizuje? Czy to wada?",
    a: "To nie wada, tylko naturalny proces. Miód to głównie cukry, a glukoza z czasem tworzy drobne kryształki. Rzepakowo-mniszkowy robi to szybko, nawet po kilku tygodniach, a akacjowy bardzo długo pozostaje płynny. Skrystalizowany miód ma ten sam smak i wartość. Jeśli wolisz płynny, wstaw słoik do ciepłej wody, do ok. 40°C. Nie do mikrofalówki i nie na gaz.",
  },
  {
    q: "Jak przechowywać miód?",
    a: "W szczelnie zamkniętym słoiku, w suchym i ciemnym miejscu, w temperaturze pokojowej lub nieco niższej. Lodówka nie jest potrzebna. Miód najlepiej nabierać zawsze suchą łyżeczką.",
  },
  {
    q: "Jak pakujecie słoiki do wysyłki?",
    a: "Każde zamówienie pakujemy starannie, bo szkło wymaga troski. Dla bezpieczeństwa w jednej paczce wysyłamy maksymalnie 4 duże słoiki (1,2 kg) albo 6 małych. Większe zamówienie trafi do Ciebie w kilku paczkach.",
  },
  {
    q: "Od ilu złotych wysyłka jest darmowa i ile kosztuje poniżej?",
    a: `Od ${FREE_SHIPPING_THRESHOLD} zł wartości produktów wysyłka jest darmowa. Poniżej tej kwoty paczkomat InPost kosztuje ${SHIPPING_PARCEL} zł, a kurier ${SHIPPING_COURIER} zł. Odbiór osobisty jest bezpłatny: w Topolnie i w Świeciu po umówieniu oraz w Bydgoszczy w dni robocze po 15:00, po telefonie.`,
  },
  {
    q: "Jak długo trwa realizacja zamówienia?",
    a: "Wysyłamy w ciągu 1–3 dni roboczych od zaksięgowania płatności. W grudniu u przewoźników bywa tłoczno, dlatego zamówienie na prezent warto złożyć z zapasem, najpóźniej na około tydzień przed Wigilią.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-28 bg-[#fbf7f0] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="uppercase text-xs tracking-[0.2em] text-[#9a5b08] mb-2">Pytania i odpowiedzi</div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2a1a0a] tracking-tight">Najczęstsze pytania</h2>
          <p className="mt-3 mb-6 text-[15px] leading-relaxed text-[#4b3a28]">
            Krótko o tym, o co pytacie najczęściej. Jeśli czegoś tu brakuje, napisz: kontakt@jankesowapasieka.pl.
          </p>
          <TrustSignals compact />
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.05}>
          <div className="divide-y divide-[#e6d9c3] rounded-2xl border border-[#e6d9c3] bg-white">
            {FAQ_ITEMS.map((item, i) => (
              <details key={item.q} className="faq-item group" open={i === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left font-medium text-[#2a1a0a] hover:text-[#9a5b08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a12] rounded-2xl">
                  <span className="text-[15px] sm:text-base leading-snug">{item.q}</span>
                  <ChevronDown className="faq-chevron h-5 w-5 shrink-0 text-[#9a5b08] transition-transform" aria-hidden />
                </summary>
                <p className="px-5 pb-5 sm:px-6 text-[15px] leading-relaxed text-[#4b3a28]">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
