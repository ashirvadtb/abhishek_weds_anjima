// ─────────────────────────────────────────────
//  WEDDING CONFIG  —  Edit everything here
// ─────────────────────────────────────────────

export const wedding = {
  groom: "Abhishek",
  groomFull: "Abhishek",
  bride: "Anjima",
  brideFull: "Anjima",
  hashtag: "#AbhishekWedsAnjima2027",

  // ISO date for countdown timer (muhurtham start)
  weddingDateTime: "2027-01-10T11:00:00",
  // Used for the "Add to Calendar" end time (muhurtham end)
  weddingEndDateTime: "2027-01-10T12:00:00",
  weddingDateDisplay: "January 10, 2027",
  weddingDay: "Sunday",
  // Malayalam calendar date — leave "" to hide
  malayalamDate: "",

  contact: {
    // TODO: replace with Abhishek / Anjima family contact number
    phone: "7561053532",
    whatsapp: "917561053532",
  },

  seo: {
    title: "Abhishek & Anjima — Wedding Invitation",
    description:
      "Join us as we celebrate the wedding of Abhishek & Anjima on Sunday, January 10, 2027 at the bride's home. Muhurtham 11:00 AM – 12:00 PM, reception from 4 PM onwards at the groom's home, Thiruvallur.",
    // Fallback site URL. On Vercel the real production domain is detected
    // automatically (VERCEL_PROJECT_PRODUCTION_URL) — see app/layout.tsx.
    url: "https://abhishek-weds-anjima.vercel.app",
    // Static JPEG path, resolved against the site URL. Rename the file when the
    // image changes so WhatsApp can't serve a cached copy of the old one.
    ogImage: "/images/og-abhishek-anjima.jpg",
  },

  event: {
    title: "Wedding Ceremony",
    venue: "Bride's Home",
    // TODO: add the bride's home address — leave "" to hide
    address: "",
    // Guest arrival time — leave "" to hide
    arrival: "",
    muhurthamStart: "11:00 AM",
    muhurthamEnd: "12:00 PM",
    noReception: false,
    reception: "4:00 PM onwards",
    receptionVenue: "At the groom's home, that evening",
    receptionLocation: {
      name: "Groom's Home",
      address: "Kannans House, Thiruvallur, Kerala 673523",
      mapEmbed:
        "https://maps.google.com/maps?q=HM54%2BH4X%20Kannans%20house%2C%20Thiruvallur%2C%20Kerala%20673523&z=16&output=embed",
      mapLink: "https://maps.app.goo.gl/FWK4Hk7Ps1w9ve326",
    },
    // Google Maps embed src for the bride's home — leave "" to hide the map
    mapEmbed: "",
    // Google Maps link for the bride's home — leave "" to hide directions
    mapLink: "",
  },

  // ── Gallery images ────────────────────────────
  // Pre-wedding shoot (Dedica Stories)
  gallery: [
    {
      src: "/images/aa-01.jpg",
      alt: "Abhishek & Anjima — Reading Together",
      aspect: "portrait",
    },
    {
      src: "/images/aa-04.jpg",
      alt: "Abhishek & Anjima — A Little Dance",
      aspect: "portrait",
    },
    {
      src: "/images/aa-06.jpg",
      alt: "Abhishek & Anjima — Under the Tree",
      aspect: "portrait",
    },
    {
      src: "/images/aa-03.jpg",
      alt: "Abhishek & Anjima — Stolen Glances",
      aspect: "portrait",
    },
    {
      src: "/images/aa-05.jpg",
      alt: "Abhishek & Anjima — A Walk in Bloom",
      aspect: "portrait",
    },
    {
      src: "/images/aa-07.jpg",
      alt: "Abhishek & Anjima — Running Free",
      aspect: "portrait",
    },
    {
      src: "/images/aa-08.jpg",
      alt: "Abhishek & Anjima — Picture Perfect",
      aspect: "portrait",
    },
    {
      src: "/images/aa-12.jpg",
      alt: "Abhishek & Anjima — Sitting Pretty",
      aspect: "portrait",
    },
    {
      src: "/images/aa-02.jpg",
      alt: "Abhishek & Anjima — Shared Story",
      aspect: "portrait",
    },
    {
      src: "/images/aa-09.jpg",
      alt: "Abhishek & Anjima — Through His Lens",
      aspect: "portrait",
    },
    {
      src: "/images/aa-11.jpg",
      alt: "Abhishek & Anjima — Hand in Hand",
      aspect: "portrait",
    },
    {
      src: "/images/aa-10.jpg",
      alt: "Abhishek & Anjima — Picnic in the Meadow",
      aspect: "portrait",
    },
  ],

  // Hero & cover photos
  heroImage: "/images/aa-10.jpg",
  coupleImage: "/images/aa-12.jpg",
};
