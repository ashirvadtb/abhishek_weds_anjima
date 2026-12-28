"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { wedding } from "@/lib/config";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getTime(target: string) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export default function Hero() {
  const [t, setT] = useState(getTime(wedding.weddingDateTime));

  useEffect(() => {
    const id = setInterval(() => setT(getTime(wedding.weddingDateTime)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { v: t.d, l: "Days" },
    { v: t.h, l: "Hours" },
    { v: t.m, l: "Min" },
    { v: t.s, l: "Sec" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col overflow-x-hidden"
    >
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <Image
          src={wedding.heroImage}
          alt={`${wedding.groom} & ${wedding.bride}`}
          fill
          className="object-cover object-[center_40%] md:object-[center_35%]"
          priority
          quality={92}
          sizes="100vw"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(35,37,28,0.16) 0%, transparent 14%), linear-gradient(90deg, rgba(247,247,242,0.22) 0%, rgba(247,247,242,0.06) 28%, transparent 52%), linear-gradient(180deg, transparent 78%, rgba(247,247,242,0.28) 100%)",
          }}
        />
      </div>

      {/* Invitation block */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-24 sm:pt-[5.5rem] md:pt-28 lg:pt-32">
        <div className="max-w-[20rem] md:max-w-xl lg:max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-3 md:mb-5">
            <span
              className="block w-4 md:w-6 h-px shrink-0"
              style={{ background: "var(--blush)" }}
              aria-hidden="true"
            />
            <span
              className="text-[0.58rem] md:text-[0.68rem] tracking-[0.26em] uppercase font-medium"
              style={{
                color: "var(--blush-d)",
                textShadow: "0 1px 8px rgba(251,251,246,0.7)",
              }}
            >
              {wedding.weddingDateDisplay} · {wedding.weddingDay}
            </span>
          </div>

          <h1
            className="font-serif mb-5 sm:mb-7 md:mb-10"
            style={{
              color: "var(--ink-soft)",
              fontWeight: 300,
              textShadow: "0 2px 22px rgba(251,251,246,0.55)",
            }}
          >
            <span
              className="block leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2.35rem, 8vw, 6.5rem)" }}
            >
              {wedding.groom}
            </span>
            <span
              className="block font-serif italic leading-none my-0.5 md:my-1"
              style={{
                fontSize: "clamp(1rem, 2.2vw, 1.75rem)",
                color: "var(--blush)",
                fontWeight: 400,
                letterSpacing: "0.08em",
              }}
              aria-hidden="true"
            >
              &amp;
            </span>
            <span
              className="block leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2.35rem, 8vw, 6.5rem)" }}
            >
              {wedding.bride}
            </span>
          </h1>

          <div
            className="grid grid-cols-4 gap-2.5 sm:gap-4 md:gap-8 max-w-sm md:max-w-md"
            role="timer"
            aria-live="polite"
            aria-label="Countdown to the wedding"
          >
            {units.map(({ v, l }, i) => (
              <div
                key={l}
                className="min-w-0 relative"
                style={
                  i > 0
                    ? {
                        borderLeft: "1px solid rgba(107,117,71,0.35)",
                        paddingLeft: "0.55rem",
                      }
                    : undefined
                }
              >
                <span
                  className="block font-serif tabular-nums leading-none tracking-tight"
                  style={{
                    fontSize: "clamp(1.2rem, 3.2vw, 2.5rem)",
                    color: "var(--ink-soft)",
                    fontWeight: 400,
                    textShadow: "0 1px 12px rgba(251,251,246,0.55)",
                  }}
                >
                  {pad(v)}
                </span>
                <span
                  className="mt-1.5 md:mt-2 block text-[0.5rem] md:text-[0.58rem] tracking-[0.18em] uppercase font-medium"
                  style={{ color: "var(--ink-mid)", opacity: 0.7 }}
                >
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-1 min-h-6 sm:min-h-10" aria-hidden="true" />

      {/* CTA — centered on mobile, clear of browser chrome / home indicator */}
      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-4"
        style={{
          paddingBottom:
            "max(1.5rem, calc(1rem + env(safe-area-inset-bottom, 0px)))",
        }}
      >
        <div className="flex justify-center md:justify-start">
          <a
            href="#details"
            className="btn-coral w-full max-w-[17.5rem] sm:w-auto sm:max-w-none"
          >
            View Details
          </a>
        </div>
      </div>

      {/* Scroll cue — absolute so it never pushes or clips the CTA */}
      <div
        className="absolute right-4 sm:right-6 md:right-10 bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] z-10 hidden sm:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="text-[0.48rem] tracking-[0.26em] uppercase"
          style={{
            color: "var(--ink-mid)",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            opacity: 0.45,
          }}
        >
          Scroll
        </span>
        <span
          className="block w-px h-7 animate-pulse"
          style={{ background: "var(--blush)", opacity: 0.55 }}
        />
      </div>
    </section>
  );
}
