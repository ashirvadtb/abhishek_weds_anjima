# 💍 Abhishek & Anjima — Wedding Invitation

Modern, dark-themed Next.js 14 wedding website.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Edit Content

**Everything is in `lib/config.ts`** — names, dates, venue, images, gallery.

## Replace Photos

Put your photos in `/public/images/` and update the paths in `lib/config.ts`:

| Key | File | Size |
|-----|------|------|
| `heroImage` | `/public/images/hero.jpg` | 1800×1200 |
| `coupleImage` | `/public/images/couple.jpg` | 900×1200 |
| `seo.ogImage` | `/public/images/og-abhishek-anjima.jpg` | 1200×630 |
| `gallery[n].src` | `/public/images/gallery-1.jpg` … | 900px wide |

For local images use: `src: "/images/hero.jpg"` (no `https://`)

## Google Maps

1. Go to maps.google.com → search your venue
2. Share → Embed a map → copy the `src=""` URL
3. Paste into `lib/config.ts` → `event.mapEmbed`

## Deploy on Vercel (3 steps)

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "init"
git remote add origin https://github.com/YOUR/repo.git
git push -u origin main

# 2. Go to vercel.com/new → Import repo → Deploy

# 3. Add env var in Vercel dashboard:
#    NEXT_PUBLIC_SITE_URL = https://your-domain.vercel.app
```

## RSVP — Production Storage

The default API keeps RSVPs in memory (resets on redeploy).
For persistent storage, use **Supabase** (free):

1. Create a `rsvps` table in Supabase
2. `npm install @supabase/supabase-js`
3. Replace the in-memory store in `app/api/rsvp/route.ts`

```ts
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);
// await supabase.from("rsvps").insert(entry);
```
