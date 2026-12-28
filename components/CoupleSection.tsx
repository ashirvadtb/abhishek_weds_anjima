"use client";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { wedding } from "@/lib/config";

export default function CoupleSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section
      className="py-24 md:py-0 md:min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--ivory-2)" }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-0 items-center">
          {/* Photo — full bleed on md+ */}
          <div
            ref={ref}
            className="relative md:-ml-12 lg:-ml-24"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateX(-32px)",
              transition: "opacity 0.9s ease, transform 0.9s ease",
            }}
          >
            <div className="relative aspect-[3/4] max-h-[75vh] overflow-hidden photo-shine rounded-2xl shadow-2xl">
              <Image
                src={wedding.coupleImage}
                alt={`${wedding.groom} & ${wedding.bride}`}
                fill
                className="object-cover object-top"
                quality={88}
              />
              {/* Subtle fade on right edge (into text area) */}
              <div
                className="absolute inset-y-0 right-0 w-24 hidden md:block"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--ivory-2))",
                }}
              />
            </div>

            {/* Floating date card */}
            <div
              className="absolute bottom-6 right-6 md:-right-6 p-5 z-10 rounded-2xl shadow-xl"
              style={{
                background: "rgba(255,255,255,0.88)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(212,120,138,0.2)",
              }}
            >
              <p
                className="font-serif italic text-3xl"
                style={{ color: "var(--blush)" }}
              >
                08.11
              </p>
              <p
                className="text-[0.6rem] tracking-[0.2em] uppercase mt-1"
                style={{ color: "var(--muted)" }}
              >
                2026
              </p>
            </div>
          </div>

          {/* Text */}
          <div
            className="md:pl-16 lg:pl-24"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateX(32px)",
              transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
            }}
          >
            <span className="eyebrow mb-6">Two Lives, One Journey</span>

            <h2
              className="font-serif mb-6"
              style={{
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                lineHeight: 1,
                color: "var(--ink)",
              }}
            >
              {wedding.groomFull}
              <br />
              <span
                className="font-serif italic"
                style={{
                  fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)",
                  color: "var(--blush)",
                }}
              >
                &amp;
              </span>
              <br />
              {wedding.brideFull}
            </h2>

            <p
              className="text-base leading-relaxed mb-8 max-w-sm"
              style={{ color: "var(--ink-mid)", fontWeight: 300 }}
            >
              Two families, one celebration of love. We are humbled and
              overjoyed to invite you to share in this beautiful beginning as
              two souls become one on this auspicious day.
            </p>

            <div
              className="flex items-center gap-3 text-sm"
              style={{ color: "var(--ink-mid)" }}
            >
              <svg
                className="w-4 h-4 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <a
                href={`tel:${wedding.contact.phone}`}
                className="transition-colors hover:opacity-70"
                style={{ color: "var(--blush)" }}
              >
                {wedding.contact.phone}
              </a>
            </div>

            <div className="mt-8">
              <a href="#details" className="btn-coral">
                View Event Details
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
