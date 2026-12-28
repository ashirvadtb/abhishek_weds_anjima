import { wedding } from "@/lib/config";

export default function Footer() {
  return (
    <footer
      className="py-20 border-t"
      style={{ background: "var(--ivory-2)", borderColor: "rgba(107,117,71,0.15)" }}
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Monogram watermark */}
        <p
          className="font-serif italic mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)", color: "rgba(107,117,71,0.12)", lineHeight: 1 }}
        >
          A × A
        </p>

        <p
          className="font-serif mb-2"
          style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", color: "var(--ink)" }}
        >
          {wedding.groomFull} &amp; {wedding.brideFull}
        </p>

        <p
          className="text-xs tracking-[0.25em] uppercase mb-8"
          style={{ color: "var(--blush)" }}
        >
          {wedding.weddingDateDisplay} &nbsp;·&nbsp; {wedding.event.venue}
        </p>

        <p
          className="text-sm italic max-w-md mx-auto mb-10 leading-loose"
          style={{ color: "var(--muted)", fontWeight: 300 }}
        >
          &ldquo;Where there is love, there is life.&rdquo;
        </p>

        {/* Contact */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
          <a
            href={`tel:${wedding.contact.phone}`}
            className="flex items-center gap-2 text-xs transition-colors"
            style={{ color: "var(--ink-mid)" }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {wedding.contact.phone}
          </a>
          {(wedding.event.mapLink || wedding.event.receptionLocation.mapLink) && (
          <>
          <span style={{ color: "var(--border)" }}>·</span>
          <a
            href={wedding.event.mapLink || wedding.event.receptionLocation.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs transition-colors"
            style={{ color: "var(--ink-mid)" }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {wedding.event.mapLink ? "Get Directions" : "Reception Location"}
          </a>
          </>
          )}
        </div>

        {/* Hashtag */}
        <p
          className="text-xs tracking-[0.2em] mb-10"
          style={{ color: "rgba(35,37,28,0.25)" }}
        >
          {wedding.hashtag}
        </p>

        <p
          className="text-[0.6rem] tracking-widest uppercase"
          style={{ color: "rgba(35,37,28,0.2)" }}
        >
          Made with love for {wedding.groom} &amp; {wedding.bride}
        </p>
      </div>
    </footer>
  );
}
