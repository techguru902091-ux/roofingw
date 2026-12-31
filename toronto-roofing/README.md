# Alpha Roofing Canada — Website & Admin Panel

A modern, SEO-optimised Next.js + Tailwind CSS website for **Alpha Roofing Canada**, a Markham, ON roofing contractor. Includes an appointment booking system and a password-protected admin panel to view all bookings.

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your actual credentials:

```bash
# ─── Supabase ───
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY

# ─── Database (optional — this project uses Supabase) ───
# Placeholder value — the app does not use a local database.
DATABASE_URL=postgresql://placeholder:placeholder@localhost:5432/placeholder

# ─── Admin session ───
# Generate a random 64-character hex string for this secret.
ADMIN_SESSION_SECRET=your-64-character-hex-secret-here
```

> **Important:** If you skip `.env.local`, the app will still run — the homepage and all public pages will work. Bookings and the admin panel require Supabase to be configured.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build

```bash
npm run build
npm start
```

## Admin Panel

The admin panel is at **`/admin`** (linked from the **footer** only).

- **First-time setup:** If no admin account exists, the login page shows a **signup form**. Create the admin account once — this slot closes permanently after the first account is created.
- **Login:** After the admin account is created, the signup form is replaced by a login form.
- **Dashboard:** View all bookings with customer details (name, email, phone, service, appointment date/time, location, and notes). Includes search and logout.

## Supabase Setup

Before the booking form and admin panel work, you need to set up two tables in your Supabase project:

1. **`bookings`** — Run `supabase/bookings.sql` in the Supabase SQL Editor.
2. **`admins`** — Run `supabase/admins.sql` in the Supabase SQL Editor.

Then disable Row Level Security on both tables (the SQL files include the commands).

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Supabase** (bookings + admin auth)
- Self-hosted fonts (Fontsource)

## Project Structure

```
src/
├── app/
│   ├── admin/              # Admin panel (login + dashboard)
│   ├── api/
│   │   ├── admin/          # Admin API routes (auth + bookings)
│   │   └── bookings/       # Booking submission API
│   ├── book/               # Booking page
│   ├── services/           # Services page
│   ├── layout.tsx          # Root layout + SEO metadata
│   ├── page.tsx            # Homepage
│   ├── robots.ts           # robots.txt (disallows /admin)
│   ├── sitemap.ts          # sitemap.xml
│   └── manifest.ts         # web manifest
├── components/             # UI components (Navbar, Hero, Footer, etc.)
├── data/                   # Services, testimonials, FAQ data
└── lib/                    # Supabase client, admin auth helpers
supabase/
├── bookings.sql            # Bookings table schema + RLS
└── admins.sql              # Admins table schema + RLS
```
