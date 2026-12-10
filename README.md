# Pragati Pratishthan — Redesigned Website

Modern, accessible, mobile-first Next.js (App Router + TypeScript + Tailwind CSS) redesign for **Pragati Pratishthan** (*Serving Tribals Since 1972*).

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Icons & Motion:** `lucide-react`, `framer-motion`
- **Fonts:** `Lora` (editorial serif), `Plus Jakarta Sans` (UI/body), `Noto Sans Devanagari` (Devanagari & Sanskrit support)
- **Deployment Target:** GitHub + Vercel

## Pages & Features

- `/` — Interactive hero, impact snapshot strip, Hearing Impaired School campaign spotlight, 4 core programs, 7 strategic pillars, interactive 1972–2024 milestone timeline, CSR/FCRA partners, community voices, and latest field stories
- `/our-story` — Genesis since 1972 by Shri Vasantrao Patwardhan, Vision & Mission, 4 strategic action priorities, and 7 Areas of Work
- `/team` — Board of Trustees and executive management
- `/the-challenge` — 5 key rural challenges with paired field photography
- `/our-approach` — 3-step community-first methodology and detailed intervention areas
- `/our-impact` — Outcomes across Tap Water, Agriculture, Education, and Solar Gram + interactive milestone archive
- `/blog` & `/blog/[slug]` — Full field articles with dedicated reader pages
- `/join-us` — Dual-track Volunteer Registration & CSR / Institutional Partnership form (`/api/volunteer`)
- `/donate` — Interactive sponsorship selector (`₹1,000` Uniform, `₹5,000–8,000` Lunch, `₹10,000` *दत्तक पालक*, `₹20,000` Speech Therapy, or custom amount) + 2-step donor details & UPI QR (`pragatipratishtan@sbi`) payment flow (`/api/donate`)
- `/contact` — Visible Jawhar & Thane office details, embedded campus map, and contact form (`/api/contact`)
- `/privacy-policy`, `/terms-conditions`, `/refund-policy` — Legal pages
- `/sitemap.xml` & `/robots.txt` — Built-in SEO metadata routes

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables (Vercel / Local)

Configure optional email forwarding in `.env.local` (never commit `.env.local`) and in Vercel **Project Settings → Environment Variables**:

- `RESEND_API_KEY` — Optional Resend API key for forwarding form submissions via email
- `CONTACT_RECEIVER_EMAIL` — Destination inbox (defaults to `pragatipratishthan7@gmail.com`)
- `RESEND_FROM_EMAIL` — Verified sender address for Resend

## Deploy to Vercel via GitHub

1. Push the contents of `pragati-pratishthan-web` to a new GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add environment variables (`RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, `RESEND_FROM_EMAIL`) if email notifications are enabled.
4. Deploy — Vercel automatically detects Next.js and builds with `npm run build`.
