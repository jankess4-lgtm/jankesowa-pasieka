import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";

export default function ShippingNote({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border border-brand-brown/10 bg-white px-4 py-3 text-sm text-brand-brown ${className}`}
    >
      <p className={compact ? "leading-snug" : "leading-relaxed"}>
        <span className="font-medium">Dostawa:</span> paczkomat 14 zł · kurier 16 zł ·
        odbiór osobisty 0 zł. <span className="font-medium">Darmowa wysyłka od {FREE_SHIPPING_THRESHOLD} zł</span> wartości produktów.
      </p>
      {!compact && (
        <>
          <p className="mt-1.5 text-xs text-brand-brown/80 leading-relaxed">
            <span className="font-medium text-brand-brown">Po świętach:</span> paczki kurierem i do paczkomatu
            wysyłamy od 28 grudnia. Odbiór osobisty za 0 zł w Topolnie, Świeciu i Bydgoszczy jest nadal możliwy po umówieniu.
          </p>
          <p className="mt-1.5 text-xs text-brand-brown/70 leading-relaxed">
            W zestawie trzech dużych słoików (135 zł zamiast 150 zł) wysyłka jest już darmowa.
            W zestawie dwóch dużych (95 zł) wysyłka też jest darmowa.
            W zestawie trzech małych (80 zł) i w zestawie świątecznym (89 zł) wysyłka również jest darmowa.
          </p>
        </>
      )}
    </div>
  );
}
