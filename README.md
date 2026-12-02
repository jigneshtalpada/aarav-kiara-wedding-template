# Aarav & Kiara — Royal Wedding Invitation Template

An interactive, editorial-style digital wedding invitation built with **Next.js (App Router)** and **React**. Designed around a 4-day royal celebration in Jaipur, it features a wax-seal envelope opening sequence, rich scroll-driven storytelling, interactive guest utilities, and centralized configuration for easy customization.

---

## ✨ Features

- **Preloader & Interactive Envelope Intro** — Animated GSAP wax-seal envelope opening sequence (`EnvelopeIntro`) with a **Replay Intro** option in the navbar and footer.
- **Editorial Storytelling** — Hero banner, sacred invocation & family invitation (`InvitationSection`), horizontal scroll showcase (`HorizontalStorySection`), detailed story chapters (`StorySection`), and couple memories (`MemoriesSection`).
- **Live Wedding Countdown** — Real-time countdown targeting the ceremony date configured in `WEDDING_CONFIG.date.isoTarget`.
- **Multi-Day Events & `.ics` Calendar Export** — Day-by-day schedule (Mehendi, Haldi, Wedding Ceremony, Reception) with dress codes, Google Maps links, and RFC 5545 `.ics` calendar downloads for individual events or the entire itinerary (`src/utils/calendar.js`).
- **Photo Gallery** — Curated editorial photography showcase (`GallerySection`) backed by `next/image` and local assets in `public/images/`.
- **Interactive Gold-Foil Scratch Card** — HTML5 `<canvas>` scratch-off reveal (`ScratchCardSection`) uncovering a private welcome note.
- **Venue & Travel Guide** — Palace address, airport/railway arrival notes, and embedded Google Map (`VenueSection`).
- **3-Step WhatsApp RSVP** — Multi-step attendance, guest count, and meal preference form (`RsvpSection`) that generates and opens a pre-filled WhatsApp message.
- **Shagun / Gift Registry Drawer** — Collapsible card (`GiftSection`) with a geometric QR motif and one-click UPI ID copy.
- **Guest Wishes & Invite Sharing** — Session-based guestbook (`GuestInteractionsSection`) alongside copy-link, WhatsApp share, Web Share API, and print support.
- **Ambient Music Player** — User-triggered audio player (`MusicContext` & `MusicPlayer`) supporting a custom `audioSrc` URL with a built-in Web Audio API Raag Yaman-inspired harmonic synth fallback.
- **Polished Motion & UX** — Smooth scrolling via **Lenis**, **GSAP** & **Framer Motion** transitions, custom cursor, and subtle floral overlays.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Animations & Scroll:** [GSAP](https://gsap.com/), [Framer Motion](https://www.framer.com/motion/), [Lenis](https://lenis.darkroom.engineering/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** `next/font/google` (`Cormorant Garamond`, `Playfair Display`, `DM Sans`)
- **Styling:** CSS Modules + global design tokens in `src/app/globals.css`

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended LTS)
- `npm`, `yarn`, `pnpm`, or `bun`

### Installation & Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server after building |
| `npm run lint` | Runs ESLint (`eslint-config-next`) |

---

## 🎨 Customizing the Template

Almost all wedding content is centralized so you can adapt the site without digging through every component:

1. **Couple, Dates, Venue, Events & Contacts**  
   Edit [`src/data/weddingData.js`](src/data/weddingData.js):
   - `WEDDING_CONFIG`: Couple names, monogram, hashtag, target ISO date, venue address & Google Maps URLs, music `audioSrc`, scratch card message, UPI ID, and WhatsApp RSVP number (`rsvp.whatsappNumber`).
   - `INVITATION_FAMILIES`: Invocation text and bride/groom family details.
   - `HORIZONTAL_SCENES`, `STORY_CHAPTERS`, `COUPLE_MEMORIES`: Story timeline and captions.
   - `WEDDING_EVENTS`: Event schedule, ISO timestamps (used for `.ics` downloads), dress codes, and venues.
   - `GALLERY_PHOTOS` & `INITIAL_DEMO_WISHES`: Gallery items and initial guestbook wishes.

2. **Images**  
   Replace the files in `public/images/` (or update image paths in `src/data/weddingData.js`). Remote images from `images.pexels.com` are also permitted in [`next.config.mjs`](next.config.mjs).

3. **SEO & Page Metadata**  
   Update `metadata` (page title, description, OpenGraph tags) in [`src/app/layout.js`](src/app/layout.js).

4. **Theme & Styling**  
   Adjust global colors, typography variables, and paper textures in [`src/app/globals.css`](src/app/globals.css) and component-level `.module.css` files in `src/components/`.

---

## 📁 Project Structure

```text
├── public/
│   └── images/                  # Wedding photography & venue assets
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles & design tokens
│   │   ├── layout.js            # Root layout, Google fonts & SEO metadata
│   │   └── page.js              # Home route rendering WeddingExperience
│   ├── components/              # Modular section & UI components (+ CSS Modules)
│   │   ├── WeddingExperience.jsx
│   │   ├── EnvelopeIntro.jsx
│   │   ├── EventsSection.jsx
│   │   ├── ScratchCardSection.jsx
│   │   ├── RsvpSection.jsx
│   │   ├── MusicContext.jsx
│   │   └── ...
│   ├── data/
│   │   └── weddingData.js       # Central content & configuration
│   └── utils/
│       └── calendar.js          # RFC 5545 (.ics) calendar file generator
├── next.config.mjs
├── jsconfig.json                # `@/*` -> `./src/*` path alias
└── package.json
```

---

## 🚢 Deployment

You can deploy this Next.js application to [Vercel](https://vercel.com/new) or any platform that supports Node.js / Next.js:

```bash
npm run build
npm run start
```
