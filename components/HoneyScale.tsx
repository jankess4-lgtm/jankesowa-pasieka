"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HoneyScaleItem } from "@/lib/honey-scale";

export default function HoneyScale({ items }: { items: HoneyScaleItem[] }) {
  const [active, setActive] = useState(0);
  if (items.length === 0) return null;
  const current = items[Math.min(active, items.length - 1)];
  const gradient = `linear-gradient(90deg, ${items.map((i) => i.color).join(", ")})`;

  return (
    <div>
      {/* Skala */}
      <div className="relative mt-10">
        <div
          className="h-3 sm:h-4 rounded-full ring-1 ring-white/15 shadow-[0_0_24px_rgba(240,168,28,0.15)]"
          style={{ background: gradient }}
          aria-hidden
        />
        <div className="mt-2 flex justify-between text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#d9c7a6]/70" aria-hidden>
          <span>najjaśniejszy</span>
          <span>ciemniejszy</span>
        </div>
      </div>

      <div
        className="mt-6 grid gap-3 sm:gap-4"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        role="group"
        aria-label="Wybierz miód ze skali barw"
      >
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={selected}
              className={`group rounded-2xl border px-1 py-4 sm:px-4 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0a81c] ${
                selected
                  ? "border-[#f0a81c] bg-white/[0.07]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/30"
              }`}
            >
              <span
                className={`mx-auto block h-10 w-10 sm:h-14 sm:w-14 rounded-full transition-transform ${
                  selected ? "scale-110 ring-2 ring-[#f0a81c] ring-offset-2 ring-offset-[#1c1208]" : "group-hover:scale-105"
                }`}
                style={{ background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.28), ${item.color} 55%)` }}
                aria-hidden
              />
              <span className="mt-3 block font-serif text-[13px] sm:text-lg leading-tight text-[#fbf7f0]">
                {item.name}
              </span>
              <span className="mt-0.5 block text-[10px] sm:text-xs tracking-wider uppercase text-[#f0a81c]">{item.tone}</span>
            </button>
          );
        })}
      </div>

      {/* Szczegóły wybranego miodu */}
      <div
        className="mt-6 grid sm:grid-cols-[180px_1fr] gap-5 sm:gap-7 rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6"
        aria-live="polite"
      >
        <div className="relative aspect-[4/3] sm:aspect-[3/4] rounded-2xl overflow-hidden bg-[#140c05]">
          <Image
            key={current.key}
            src={current.image}
            alt={`Miód ${current.name.toLowerCase()} z Jankesowej Pasieki`}
            fill
            sizes="(max-width: 640px) 100vw, 180px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="h-4 w-4 rounded-full shrink-0" style={{ background: current.color }} aria-hidden />
            <h3 className="font-serif text-2xl sm:text-3xl text-[#fbf7f0]">Miód {current.name.toLowerCase()}</h3>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-[#e9dcc4]">{current.note}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={current.href}
              className="inline-flex items-center rounded-md bg-[#d98a12] px-5 py-2.5 text-sm font-medium text-[#140c05] transition hover:bg-[#f0a81c]"
            >
              Zobacz ten miód · {current.unit} · {current.price} zł
            </Link>
            {current.smallHref && (
              <Link href={current.smallHref} className="text-sm text-[#f0a81c] underline-offset-4 hover:underline">
                Mały słoik 350 ml · {current.smallPrice} zł →
              </Link>
            )}
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#d9c7a6]/60">
        Odcienie są poglądowe. Kolor miodu zmienia się z czasem, gdy miód krystalizuje.
      </p>
    </div>
  );
}
