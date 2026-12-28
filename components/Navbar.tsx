"use client";
import { useEffect, useState } from "react";
import { wedding } from "@/lib/config";

const links = [
  { label: "Details", href: "#details" },
  { label: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const markColor = scrolled ? "var(--blush)" : "var(--ivory)";
  const ampColor = scrolled ? "var(--sand)" : "rgba(255,249,242,0.85)";
  const iconColor = scrolled ? "var(--ink)" : "var(--ivory)";
  const linkColor = scrolled ? "var(--ink-mid)" : "var(--ivory)";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl border-b" : ""
      }`}
      style={
        scrolled
          ? {
              background: "rgba(250,248,245,0.92)",
              borderColor: "rgba(44,36,32,0.1)",
              boxShadow: "0 4px 24px rgba(44,36,32,0.08)",
            }
          : {}
      }
    >
      <div
        className={`mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-16 md:h-[4.25rem]" : "h-20 md:h-24"
        }`}
      >
        <a
          href="#"
          className="font-serif tracking-[0.04em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{
            color: markColor,
            fontSize: "clamp(1.15rem, 2vw, 1.4rem)",
            fontWeight: 400,
            textShadow: scrolled ? "none" : "0 1px 14px rgba(41,37,34,0.35)",
            outlineColor: "var(--blush)",
          }}
        >
          {wedding.groom}
          <span
            className="mx-1.5 font-serif italic text-sm"
            style={{ color: ampColor }}
          >
            &amp;
          </span>
          {wedding.bride}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[0.7rem] tracking-[0.22em] uppercase transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
                style={{
                  color: linkColor,
                  textShadow: scrolled ? "none" : "0 1px 10px rgba(41,37,34,0.3)",
                  outlineColor: "var(--blush)",
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2.5 min-w-[44px] min-h-[44px] items-end justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-md"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          style={{ outlineColor: "var(--blush)" }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[1.5px] transition-all duration-300 rounded-full ${
                i === 1 ? "w-3.5" : "w-5"
              } ${open && i === 0 ? "rotate-45 translate-y-[6.5px]" : ""}
              ${open && i === 1 ? "opacity-0" : ""}
              ${open && i === 2 ? "-rotate-45 -translate-y-[6.5px]" : ""}`}
              style={{
                background: iconColor,
                boxShadow: scrolled ? "none" : "0 1px 8px rgba(41,37,34,0.3)",
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute left-4 right-4 mt-3 overflow-hidden transition-all duration-400 rounded-3xl shadow-2xl backdrop-blur-xl ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          background: "rgba(250,248,245,0.96)",
          border: open ? "1px solid rgba(199,125,141,0.2)" : "1px solid transparent",
        }}
      >
        <ul className="px-6 py-8 flex flex-col gap-6 items-center">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-xs tracking-[0.25em] uppercase transition-colors"
                style={{ color: "var(--ink-mid)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--blush)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--ink-mid)")
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
