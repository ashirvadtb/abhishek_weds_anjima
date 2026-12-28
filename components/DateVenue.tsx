"use client";
import { useInView } from "react-intersection-observer";
import { wedding } from "@/lib/config";

function Fade({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(24px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function DateVenue() {
  const ev = wedding.event;
  const rv = ev.receptionLocation;
  // Map column: wedding venue map if set, otherwise the reception venue map
  const mapEmbed = ev.mapEmbed || rv.mapEmbed;
  const mapLink = ev.mapEmbed ? ev.mapLink : rv.mapLink;
  const calStart = wedding.weddingDateTime.replace(/[-:]/g, "");
  const calEnd = wedding.weddingEndDateTime.replace(/[-:]/g, "");
  const location = [ev.venue, ev.address].filter(Boolean).join(", ");
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${ev.title} - ${wedding.groom} & ${wedding.bride}`)}&dates=${calStart}/${calEnd}&details=${encodeURIComponent(wedding.seo.description)}&location=${encodeURIComponent(location)}`;

  return (
    <section
      id="details"
      className="py-24 md:py-36"
      style={{ background: "var(--ivory-2)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <Fade className="mb-16 md:mb-24">
          <span className="eyebrow">The Ceremony</span>
          <h2
            className="font-serif"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.05 }}
          >
            {ev.title}
          </h2>
        </Fade>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* Left — details */}
          <div className="space-y-8">
            {/* Date block */}
            <Fade delay={100}>
              <div
                className="p-8 rounded-2xl border relative overflow-hidden group transition-colors duration-500 shadow-md"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(107,117,71,0.18)",
                }}
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--coral)] opacity-[0.05] blur-[40px] group-hover:opacity-[0.15] transition-opacity duration-500 pointer-events-none" />
                <span className="eyebrow">Date</span>
                <p
                  className="font-serif"
                  style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.1 }}
                >
                  {wedding.weddingDateDisplay}
                </p>
                <p
                  className="text-sm mt-1"
                  style={{ color: "var(--muted)", fontWeight: 300 }}
                >
                  {wedding.weddingDay}
                  {wedding.malayalamDate && <> &nbsp;·&nbsp; {wedding.malayalamDate}</>}
                </p>
                <a
                  href={calUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 mt-6 px-5 py-3 rounded-xl border border-[var(--coral)]/30 bg-[var(--coral)]/10 text-xs md:text-sm tracking-widest uppercase hover:bg-[var(--coral)]/20 hover:border-[var(--coral)]/50 transition-all w-full md:w-auto"
                  style={{ color: "var(--coral)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Add to Calendar
                </a>
              </div>
            </Fade>

            {/* Time block */}
            <Fade delay={180}>
              <div
                className="p-8 rounded-2xl border relative overflow-hidden group transition-colors duration-500 shadow-md"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(107,117,71,0.18)",
                }}
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--coral)] opacity-[0.05] blur-[40px] group-hover:opacity-[0.15] transition-opacity duration-500 pointer-events-none" />
                <span className="eyebrow">Schedule</span>
                <div className="space-y-4 mt-1">
                  {ev.arrival && (
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-1 block w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "var(--coral)" }}
                    />
                    <div>
                      <p className="text-sm font-medium">Guest Arrival</p>
                      <p
                        className="font-serif text-2xl"
                        style={{ color: "var(--coral)" }}
                      >
                        {ev.arrival}
                      </p>
                    </div>
                  </div>
                  )}
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-1 block w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "var(--gold)" }}
                    />
                    <div>
                      <p className="text-sm font-medium">Muhurtham</p>
                      <p
                        className="font-serif text-2xl"
                        style={{ color: "var(--gold)" }}
                      >
                        {ev.muhurthamStart} – {ev.muhurthamEnd}
                      </p>
                    </div>
                  </div>
                  {!ev.noReception && ev.reception && (
                    <div className="flex items-start gap-4">
                      <span
                        className="mt-1 block w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: "var(--coral)" }}
                      />
                      <div>
                        <p className="text-sm font-medium">Reception</p>
                        <p
                          className="font-serif text-2xl"
                          style={{ color: "var(--coral)" }}
                        >
                          {ev.reception}
                        </p>
                        {ev.receptionVenue && (
                          <p
                            className="text-sm mt-1"
                            style={{ color: "var(--muted)", fontWeight: 300 }}
                          >
                            {ev.receptionVenue}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Fade>

            {/* Venue block */}
            <Fade delay={260}>
              <div
                className="p-8 rounded-2xl border shadow-md"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  borderColor: "rgba(107,117,71,0.18)",
                }}
              >
                <span className="eyebrow">Venue</span>
                <p
                  className="font-serif"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", lineHeight: 1.2 }}
                >
                  {ev.venue}
                </p>
                {ev.address && (
                <p
                  className="text-sm mt-2"
                  style={{ color: "var(--muted)", fontWeight: 300 }}
                >
                  {ev.address}
                </p>
                )}
                {ev.mapLink && (
                <a
                  href={ev.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-xs tracking-widest uppercase"
                  style={{ color: "var(--coral)" }}
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Open in Maps
                </a>
                )}
              </div>
            </Fade>

            {/* Reception venue block */}
            {!ev.noReception && (
            <Fade delay={300}>
              <div
                className="p-8 rounded-2xl border shadow-md"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  borderColor: "rgba(107,117,71,0.18)",
                }}
              >
                <span className="eyebrow">Reception Venue</span>
                <p
                  className="font-serif"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", lineHeight: 1.2 }}
                >
                  {rv.name}
                </p>
                {rv.address && (
                <p
                  className="text-sm mt-2"
                  style={{ color: "var(--muted)", fontWeight: 300 }}
                >
                  {rv.address}
                </p>
                )}
                {rv.mapLink && (
                <a
                  href={rv.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-xs tracking-widest uppercase"
                  style={{ color: "var(--coral)" }}
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Open in Maps
                </a>
                )}
              </div>
            </Fade>
            )}

            {/* No reception note */}
            {ev.noReception && (
              <Fade delay={320}>
                <div
                  className="px-6 py-5 text-sm italic rounded-xl border border-white/5 shadow-lg"
                  style={{
                    borderLeft: "2px solid var(--coral)",
                    color: "var(--muted)",
                    background: "linear-gradient(90deg, rgba(176,146,79, 0.08) 0%, rgba(255,255,255,0.02) 100%)",
                  }}
                >
                  There will be no evening reception. We look forward to
                  your presence for the ceremony.
                </div>
              </Fade>
            )}
          </div>

          {/* Right — Google Maps */}
          {mapEmbed && (
          <Fade delay={200} className="h-full">
            <div
              className="overflow-hidden border rounded-2xl shadow-lg h-full min-h-[440px] relative group"
              style={{ borderColor: "rgba(107,117,71,0.2)" }}
            >
              <iframe
                src={mapEmbed}
                className="w-full h-full min-h-[440px] border-none"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={ev.mapEmbed ? "Venue map" : "Reception venue map"}
                allowFullScreen
                style={{ filter: "none" }}
              />
            </div>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-coral mt-4 w-full flex justify-center"
            >
              {ev.mapEmbed ? "Get Directions" : "Directions to Reception"}
            </a>
          </Fade>
          )}
        </div>
      </div>
    </section>
  );
}
