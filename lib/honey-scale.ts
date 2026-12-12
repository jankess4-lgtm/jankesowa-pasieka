import { products, isProductListedAsAvailable } from "./products";

export interface HoneyScaleItem {
  key: string;
  name: string;
  tone: string;
  color: string;
  note: string;
  image: string;
  href: string;
  price: number;
  unit: string;
  smallHref?: string;
  smallPrice?: number;
}

/**
 * Miody w kolejności od najjaśniejszego do najciemniejszego.
 * Na skali pokazujemy tylko te, które są teraz w sprzedaży (dostępne w sklepie).
 * Opisy pochodzą z kart produktów; odcienie są poglądowe.
 */
const SCALE = [
  {
    key: "akacjowy",
    name: "Akacjowy",
    tone: "najjaśniejszy",
    color: "#f0d683",
    slug: "miod-akacjowy-900ml",
    smallSlug: "miod-akacjowy-350ml",
    note: "Bardzo delikatny i łagodny, o subtelnym kwiatowym aromacie, a przy tym bardzo długo pozostaje płynny.",
  },
  {
    key: "rzepakowo-mniszkowy",
    name: "Rzepakowo-mniszkowy",
    tone: "jasnozłoty",
    color: "#e8c254",
    slug: "miod-rzepakowo-mniszkowy-900ml",
    smallSlug: "miod-rzepakowo-mniszkowy-350ml",
    note: "Bardzo słodki i łagodny, z nutą mniszka, szybko krystalizuje w drobną, kremową masę, co jest jego naturalną cechą.",
  },
  {
    key: "wielokwiatowy",
    name: "Wielokwiatowy",
    tone: "złocisty",
    color: "#cc962a",
    slug: "miod-wielokwiatowy-900ml",
    smallSlug: undefined,
    note: "Delikatny, kwiatowy i zrównoważony, zbierany z różnych pożytków Kujaw, krystalizuje średnio szybko.",
  },
] as const;

export function getHoneyScale(): HoneyScaleItem[] {
  const out: HoneyScaleItem[] = [];
  for (const s of SCALE) {
    const big = products.find((p) => p.slug === s.slug);
    const small = s.smallSlug ? products.find((p) => p.slug === s.smallSlug) : undefined;
    const bigOk = big && isProductListedAsAvailable(big);
    const smallOk = small && isProductListedAsAvailable(small);
    const main = bigOk ? big : smallOk ? small : undefined;
    if (!main) continue;
    out.push({
      key: s.key,
      name: s.name,
      tone: s.tone,
      color: s.color,
      note: s.note,
      image: main.image,
      href: `/produkty/${main.slug}`,
      price: main.price,
      unit: main.unit,
      smallHref: bigOk && smallOk && small ? `/produkty/${small.slug}` : undefined,
      smallPrice: bigOk && smallOk && small ? small.price : undefined,
    });
  }
  return out;
}
