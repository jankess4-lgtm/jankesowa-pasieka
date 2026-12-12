import { FREE_SHIPPING_THRESHOLD, SHIPPING_COURIER, SHIPPING_PARCEL } from "@/lib/shipping";

export default function AnnouncementBar() {
  return (
    <div
      className="bg-[#140c05] text-[#f3e6cf] text-center text-[11px] sm:text-[13px] leading-snug px-3 py-2"
      role="region"
      aria-label="Informacje o wysyłce"
    >
      <span className="font-medium text-[#f0a81c]">Darmowa wysyłka od {FREE_SHIPPING_THRESHOLD} zł</span>
      <span className="mx-2 text-[#f0a81c]/60" aria-hidden>•</span>
      <span>Zamówienia na święta realizujemy na bieżąco</span>
      <span className="hidden md:inline">
        <span className="mx-2 text-[#f0a81c]/60" aria-hidden>•</span>
        Wysyłka w 1–3 dni robocze · paczkomat {SHIPPING_PARCEL} zł · kurier {SHIPPING_COURIER} zł
      </span>
    </div>
  );
}
