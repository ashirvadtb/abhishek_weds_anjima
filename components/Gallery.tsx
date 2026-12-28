"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { wedding } from "@/lib/config";

type GalleryItem = (typeof wedding.gallery)[number];

const AUTOPLAY_MS = 2800;
const easeOut = [0.22, 1, 0.36, 1] as const;

const headerVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

function wrapIndex(i: number, len: number) {
  return ((i % len) + len) % len;
}

/** Shortest signed distance on a circular carousel */
function circularOffset(i: number, active: number, len: number) {
  let d = i - active;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      className="w-[1.05rem] h-[1.05rem]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.6}
        d={dir === "prev" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
      />
    </svg>
  );
}

function ProgressDot({
  active,
  paused,
  reduceMotion,
  onSelect,
  label,
}: {
  active: boolean;
  paused: boolean;
  reduceMotion: boolean | null;
  onSelect: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      aria-label={label}
      onClick={onSelect}
      className="relative h-1.5 rounded-full overflow-hidden transition-[width] duration-300"
      style={{
        width: active ? "1.75rem" : "0.4rem",
        background: active ? "rgba(199,125,141,0.28)" : "rgba(41,37,34,0.16)",
      }}
    >
      {active && !reduceMotion && (
        <motion.span
          key={paused ? "paused" : "run"}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: "var(--blush)" }}
          initial={{ width: paused ? "100%" : "0%" }}
          animate={{ width: paused ? "100%" : "100%" }}
          transition={
            paused
              ? { duration: 0 }
              : { duration: AUTOPLAY_MS / 1000, ease: "linear" }
          }
        />
      )}
      {active && reduceMotion && (
        <span
          className="absolute inset-0 rounded-full"
          style={{ background: "var(--blush)" }}
        />
      )}
    </button>
  );
}

export default function Gallery() {
  const photos = wedding.gallery;
  const len = photos.length;
  const slides = photos.map((g) => ({ src: g.src, alt: g.alt }));

  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const dragX = useMotionValue(0);

  const goTo = useCallback(
    (next: number) => {
      setActive(wrapIndex(next, len));
      dragX.set(0);
    },
    [dragX, len]
  );

  const go = useCallback(
    (dir: -1 | 1) => goTo(active + dir),
    [active, goTo]
  );

  const openAt = useCallback((i: number) => {
    setLightboxIdx(i);
    setLightboxOpen(true);
  }, []);

  // Observe section visibility — only autoplay when on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio > 0.25),
      { threshold: [0, 0.25, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay
  useEffect(() => {
    if (
      reduceMotion ||
      paused ||
      lightboxOpen ||
      !inView ||
      isDragging ||
      len < 2
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActive((i) => wrapIndex(i + 1, len));
      dragX.set(0);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [
    reduceMotion,
    paused,
    lightboxOpen,
    inView,
    isDragging,
    len,
    dragX,
    active,
  ]);

  // Soft settle after drag release
  useEffect(() => {
    if (isDragging) return;
    const controls = animate(dragX, 0, {
      type: "spring",
      stiffness: 280,
      damping: 32,
    });
    return () => controls.stop();
  }, [active, dragX, isDragging]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  }

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ background: "var(--ivory-3)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Soft depth wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[50%] opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 40%, rgba(212,120,138,0.12), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          className="mb-10 md:mb-14"
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="eyebrow">Moments</span>
          <h2
            className="font-serif"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1 }}
          >
            Our Gallery
          </h2>
          <motion.span
            aria-hidden
            className="mt-5 block h-px origin-left"
            style={{
              background: "rgba(212,120,138,0.35)",
              maxWidth: "6rem",
            }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.25 }}
          />
        </motion.div>
      </div>

      {/* Coverflow stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Wedding photo gallery"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="relative outline-none focus-visible:ring-2 focus-visible:ring-[var(--blush)] focus-visible:ring-offset-4"
        style={{
          height: "clamp(320px, 72vw, 520px)",
          perspective: "1400px",
        }}
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ x: dragX, touchAction: "pan-y" }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={(_, info) => {
            setIsDragging(false);
            const threshold = 70;
            const velocity = info.velocity.x;
            if (info.offset.x < -threshold || velocity < -400) go(1);
            else if (info.offset.x > threshold || velocity > 400) go(-1);
            else {
              animate(dragX, 0, { type: "spring", stiffness: 320, damping: 30 });
            }
          }}
        >
          {photos.map((item, i) => {
            const offset = circularOffset(i, active, len);
            const abs = Math.abs(offset);
            const visible = abs <= 2;
            const isActive = offset === 0;

            return (
              <CoverSlide
                key={item.src}
                item={item}
                index={i}
                offset={offset}
                visible={visible}
                isActive={isActive}
                reduceMotion={!!reduceMotion}
                onOpen={() => openAt(i)}
                onSelect={() => goTo(i)}
              />
            );
          })}
        </motion.div>

        {/* Side fade masks */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-20"
          style={{
            background:
              "linear-gradient(90deg, var(--ivory-3) 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-20"
          style={{
            background:
              "linear-gradient(270deg, var(--ivory-3) 0%, transparent 100%)",
          }}
        />

        {/* Nav arrows — above coverflow slides (active z ≈ 40) */}
        <div className="absolute inset-y-0 left-0 right-0 z-50 flex items-center justify-between px-2 sm:px-4 md:px-8 pointer-events-none">
          <NavButton
            dir="prev"
            onClick={() => go(-1)}
            label="Previous photo"
          />
          <NavButton dir="next" onClick={() => go(1)} label="Next photo" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className="flex justify-center items-center gap-2 mt-8"
          role="tablist"
          aria-label="Gallery slides"
        >
          {photos.map((_, i) => (
            <ProgressDot
              key={i}
              active={active === i}
              paused={
                paused || lightboxOpen || !inView || isDragging || !!reduceMotion
              }
              reduceMotion={reduceMotion}
              onSelect={() => goTo(i)}
              label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>

        <p
          className="text-center text-xs mt-6 tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          Auto-playing · Swipe or tap to explore
        </p>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIdx}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        styles={{
          container: { backgroundColor: "rgba(20, 16, 14, 0.92)" },
        }}
      />
    </section>
  );
}

function NavButton({
  dir,
  onClick,
  label,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95"
      style={{
        background: "rgba(255,249,242,0.82)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(199,125,141,0.28)",
        color: "var(--ink-mid)",
        boxShadow: "0 8px 24px rgba(41,37,34,0.08)",
      }}
    >
      <Chevron dir={dir} />
    </button>
  );
}

function CoverSlide({
  item,
  index,
  offset,
  visible,
  isActive,
  reduceMotion,
  onOpen,
  onSelect,
}: {
  item: GalleryItem;
  index: number;
  offset: number;
  visible: boolean;
  isActive: boolean;
  reduceMotion: boolean;
  onOpen: () => void;
  onSelect: () => void;
}) {
  const portrait = item.aspect === "portrait";
  const abs = Math.abs(offset);

  // % is relative to slide width — peeks feel intentional on mobile + desktop
  const xPct = offset * (portrait ? 72 : 78);
  const scale = isActive ? 1 : Math.max(0.7, 1 - abs * 0.15);
  const opacity = !visible ? 0 : isActive ? 1 : Math.max(0.32, 1 - abs * 0.34);
  const rotateY = reduceMotion ? 0 : offset * -11;
  const z = 40 - abs * 10;

  return (
    <motion.button
      type="button"
      aria-hidden={!visible}
      tabIndex={isActive ? 0 : -1}
      aria-label={`View ${item.alt}`}
      aria-current={isActive ? "true" : undefined}
      onClick={() => {
        if (isActive) onOpen();
        else onSelect();
      }}
      className="absolute overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blush)]"
      style={{
        width: portrait ? "min(70vw, 320px)" : "min(86vw, 540px)",
        height: "min(70vw, 460px)",
        maxHeight: "100%",
        background: "var(--parchment)",
        boxShadow: isActive
          ? "0 22px 50px rgba(41,37,34,0.18)"
          : "0 10px 28px rgba(41,37,34,0.08)",
        transformStyle: "preserve-3d",
        zIndex: z,
        pointerEvents: visible ? "auto" : "none",
      }}
      initial={false}
      animate={{
        x: `${xPct}%`,
        scale,
        opacity,
        rotateY,
        filter: isActive ? "brightness(1)" : "brightness(0.84)",
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 260, damping: 28, mass: 0.85 }
      }
    >
      <motion.div
        className="absolute inset-0"
        animate={
          reduceMotion
            ? undefined
            : isActive
              ? { scale: [1, 1.05] }
              : { scale: 1 }
        }
        transition={
          isActive
            ? { duration: AUTOPLAY_MS / 1000, ease: "linear" }
            : { duration: 0.4 }
        }
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 86vw, 540px"
          quality={90}
          priority={index < 2}
        />
      </motion.div>

      <div
        className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: isActive ? 1 : 0,
          background:
            "linear-gradient(180deg, transparent 62%, rgba(20,16,14,0.22) 100%)",
        }}
      />
    </motion.button>
  );
}
