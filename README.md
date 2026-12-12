# Lagos Home Fixers

A local directory web application connecting homeowners and residents with trusted home service providers across Lagos — covering repairs, renovations, maintenance, gardening, and related services.

## Features

- **Business Directory**: Browse verified service providers by category (`/category`, `/category/[slug]`), location (`/locations`, `/locations/[slug]`), or full search (`/search`), with individual business detail pages (`/business/[slug]`).
- **Google Maps & Places Integration**: Displays business locations on interactive Google Maps along with Google Places info, ratings, and photo proxying (`/api/business-info`, `/api/geocode`, `/api/google-photo`).
- **Editorial Blog & CMS**: Content (businesses, categories, locations, and blog posts) is fetched from Sanity via `@sanity/client` and rendered with Portable Text (`/blog`, `/blog/news`, `/blog/tips`, `/blog/[slug]`). Sanity Studio is maintained in the standalone `Homefixer-Studio` repository.
- **Interactive Forms & Workflows**: Dedicated flows to submit a business (`/submit-your-business`), make an enquiry (`/make-enquire`), partner with us (`/partner-with-us`), or report a scam (`/report-a-scam`), protected with Google reCAPTCHA Enterprise, rate-limited with Upstash Redis, stored in Supabase, and confirmed via Resend transactional emails.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript 6
- **Styling & UI**: Tailwind CSS v4, Radix UI primitives, Lucide React, Swiper, Embla Carousel, Sonner
- **Forms & Validation**: React Hook Form, Zod v4, `@hookform/resolvers`
- **CMS**: `@sanity/client`, `@sanity/image-url`, `@portabletext/react` (Sanity Studio lives in `Homefixer-Studio`)
- **Backend Services**: Supabase (`@supabase/supabase-js`), Upstash Redis (`@upstash/redis`), Resend, Google Auth Library (reCAPTCHA Enterprise), Google Maps / Places / Geocoding APIs
- **Observability**: Vercel Speed Insights (`@vercel/speed-insights`)

## Project Structure

```text
Homefixer-Directory/
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router pages and API routes
│   │   ├── api/            # Route handlers (business-info, geocode, google-photo, forms)
│   │   ├── blog/           # Blog index, category pages (news, tips), and [slug]
│   │   ├── business/       # Directory listing and single business [slug]
│   │   ├── category/       # Service categories and [slug]
│   │   ├── locations/      # Lagos locations and [slug]
│   │   └── search/         # Search results page
│   ├── components/         # UI primitives, forms, maps, sliders, layout & page sections
│   ├── contents/           # Static constants and content helpers
│   ├── lib/                # Utilities (Redis rate limiter, Portable Text, Google helpers)
│   ├── sanity/             # Sanity client, env, image builder, queries, and custom types
│   └── supabase/           # Supabase server client
└── next.config.ts          # Next.js configuration (image remote/local patterns)
```

## Getting Started

### Prerequisites

- Node.js 20+ (LTS or newer)
- npm

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# Site
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SANITY_API_VERSION=2025-08-22

# Supabase
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# Upstash Redis (rate limiting)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Resend (transactional email)
RESEND_API_KEY=

# Google Maps & Geocoding
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
GOOGLE_MAPS_API_KEY=
GOOGLE_GEOCODING_API_KEY=

# Google reCAPTCHA Enterprise
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
GOOGLE_PROJECT_ID=
GOOGLE_CREDENTIALS=
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app. To manage content in Sanity Studio, run the standalone `Homefixer-Studio` repository.

## Available Scripts

| Command                | Description                                              |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Start the Next.js development server with Turbopack      |
| `npm run build`        | Build the production application                         |
| `npm run start`        | Run the compiled production server                       |
| `npm run lint`         | Run ESLint across the project                            |
| `npm run format`       | Format project files with Prettier (4-space indentation) |
| `npm run format:check` | Check code formatting with Prettier                      |
| `npm run dev:redis:up` | Start local Redis + Upstash REST proxy on `http://127.0.0.1:8079` (requires Docker) |
| `npm run dev:redis:down` | Stop local Redis containers |
| `npm run dev:supabase:start` | Start local Supabase stack with migrations & storage buckets (requires Docker) |
| `npm run dev:supabase:stop` | Stop local Supabase containers |
| `npm run dev:supabase:status` | Print local Supabase API URL, Studio URL, and service role key |

## Local Testing Setup

To test forms, rate limiting, and API routes locally without touching production services:

1. Start **Docker Desktop**.
2. Start local Upstash-compatible Redis:
   ```bash
   npm run dev:redis:up
   ```
3. Start local Supabase (automatically applies `supabase/migrations/` to create all 4 tables and 2 storage buckets):
   ```bash
   npm run dev:supabase:start
   npm run dev:supabase:status
   ```
   Local Supabase Studio runs at `http://127.0.0.1:54323`.
4. Copy `.env.local.example` to `.env.local` and paste the local `service_role` key from `dev:supabase:status`.
5. Keep `MOCK_GOOGLE_APIS=true` in `.env.local` to mock Google Geocoding, Places, Photo, and reCAPTCHA Enterprise calls in development (automatically disabled in production).

## Deployment

This project is designed for deployment on [Vercel](https://vercel.com). Configure all required environment variables from `.env.local` in your Vercel project settings before deploying.
