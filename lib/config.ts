// ─────────────────────────────────────────────
//  WEDDING CONFIG  —  Edit everything here
// ─────────────────────────────────────────────

export const wedding = {
  groom: "Arun",
  groomFull: "Arun S Darsh",
  bride: "Anusree",
  brideFull: "Anusree A D",
  hashtag: "#ArunWedAnusree2026",

  // ISO date for countdown timer
  weddingDateTime: "2026-11-08T10:30:00",
  weddingDateDisplay: "November 8, 2026",
  weddingDay: "Sunday",
  malayalamDate: "1202 Thulam 22",

  contact: {
    phone: "7561053532",
    whatsapp: "917561053532",
  },

  seo: {
    title: "Arun & Anusree — Wedding Invitation",
    description:
      "Join us as we celebrate the wedding of Arun S Darsh & Anusree A D on November 8, 2026 at Green Auditorium, Trivandrum.",
    // Must match the live Vercel domain (WhatsApp fetches og:image from this host)
    url: "https://arun-weds-anusree.vercel.app",
    // Static JPEG only — no query strings / hashed Next OG routes (WhatsApp breaks on those)
    ogImage: "https://arun-weds-anusree.vercel.app/images/og.jpg",
  },

  event: {
    title: "Wedding Ceremony",
    venue: "Green Auditorium",
    address: "Nanniyodu, Trivandrum, Kerala",
    arrival: "10:30 AM",
    muhurthamStart: "11:35 AM",
    muhurthamEnd: "12:05 PM",
    noReception: false,
    // Google Maps embed src — replace with your actual venue embed
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.2!2d76.9366!3d8.5241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05beba9ac3bf%3A0x4c49c7756d7c9b27!2sGreen%20Auditorium!5e0!3m2!1sen!2sin!4v1234567890",
    mapLink:
      "https://maps.google.com/?q=Green+Auditorium+Nanniyodu+Trivandrum",
  },

  // ── Gallery images ────────────────────────────
  // New couple photos — beach golden-hour shoot
  gallery: [
    {
      src: "/images/IMG-20261021-WA0038.jpg.jpeg",
      alt: "Arun & Anusree — Beach Romance",
      aspect: "portrait",
    },
    {
      src: "/images/IMG-20261021-WA0042.jpg.jpeg",
      alt: "Arun & Anusree — Ocean Waves",
      aspect: "landscape",
    },
    {
      src: "/images/IMG-20261021-WA0032.jpg.jpeg",
      alt: "Arun & Anusree — Beachside Embrace",
      aspect: "portrait",
    },
    {
      src: "/images/IMG-20261021-WA0035.jpg.jpeg",
      alt: "Arun & Anusree — Ocean Kiss",
      aspect: "landscape",
    },
    {
      src: "/images/IMG-20261021-WA0039.jpg.jpeg",
      alt: "Arun & Anusree — Two Souls",
      aspect: "landscape",
    },
    {
      src: "/images/IMG-20261021-WA0054.jpg.jpeg",
      alt: "Arun & Anusree — Golden Moment",
      aspect: "landscape",
    },
    {
      src: "/images/IMG-20261021-WA0056.jpg.jpeg",
      alt: "Arun & Anusree — Holding Hands",
      aspect: "portrait",
    },
    {
      src: "/images/IMG-20261021-WA0040.jpg.jpeg",
      alt: "Arun & Anusree — Sandy Shore",
      aspect: "landscape",
    },
  ],

  // Hero & cover photos — best shots
  heroImage: "/images/IMG-20261021-WA0042.jpg.jpeg",
  coupleImage: "/images/IMG-20261021-WA0054.jpg.jpeg",
};
