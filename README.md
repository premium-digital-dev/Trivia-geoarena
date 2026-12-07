# 🌍 USA GeoArena - The Sports Geography Game

Find the world's stadiums, race tracks and great sporting moments on the map. A new round every day. ⚽🏀🏈

**Live:** [geo-arena-six.vercel.app](https://geo-arena-six.vercel.app)

## ✨ Features

### 🎯 Daily rounds
- New questions every day, from a year-long question bank
- Click the map where you think the place is
- Up to 100 points a question and 1,000 a round, based on how close you are
- **USA** (`/daily`) - the American round on a flat map framed on the country
- **World** (`/world`) - the world round on a **3D globe**, with no American questions

### 🧠 More ways to play
- **Sports quizzes** (`/quiz`) - themed trivia with a timer, lifelines and XP
- **Sport rounds** (`/round/:sport`) - a round for a single sport
- **Battle mode** (`/battle`) - play against an AI opponent (not real multiplayer)
- **Private tournaments** (`/create`, `/t/:code`) - a shared code and standings for friends
- **Archive** (`/archive`) - play the rounds of past days

### 🏆 Progress
- Global leaderboard (`/leaderboard`)
- Levels, XP and daily missions
- Day streaks with warnings before they break
- Achievements and badges
- Share cards with an emoji grid of the round

### 📍 Venue guides
- A page for every place the game asks about (`/venues`), with structured data for search engines

## 🎮 How to play

1. **Open today's round** from the home page
2. **Read the question** about a sporting place
3. **Click the map** where you think it is
4. **Confirm your guess** and see how far off you were
5. **Score points** by distance - the closer, the more

### Scoring

| Distance | Points |
|---|---|
| under 25 km | 100 🎯 |
| 25-50 km | 95 ⭐ |
| 50-100 km | 90 👍 |
| 100-200 km | 80 |
| 200-500 km | 60 |
| 500-1,000 km | 40 |
| 1,000-2,000 km | 20 |
| 2,000-5,000 km | 10 |
| 5,000 km or more | 0 |

## 🛠️ Tech stack

- **React 19** and **TypeScript**
- **Vite 8** - dev server and build, with every route prerendered for crawlers
- **Tailwind CSS** and **shadcn/ui** - styling and UI components
- **MapLibre GL 5** with **react-map-gl** - the interactive map and 3D globe
- **Framer Motion** - animation
- **React Router** - navigation
- **Supabase** - accounts, leaderboard and stored data
- **Vercel** - hosting and server functions

## 🚀 Development

```bash
# Install
npm install

# Dev server, with the API routes (http://localhost:5173)
npm run dev

# Unit tests (node:test)
npm test

# Type check
npm run typecheck

# Production build (type check, build, prerender, API bundles)
npm run build
```

Copy `.env.example` to `.env.local` and fill in the values you need. Every
service is optional; without its variables the site works the same, only
without that feature.

### Question photos

Photos come from Wikimedia Commons and are shown only after the answer, with
the author, the license and a link to the original file:

```bash
npm run images:fetch
```

The script looks up the place's page by the question's coordinates, checks
that the name matches, and takes a photo from Commons only if it has a free
license. The result is `src/lib/question-images.ts`; a question without a
reliable match stays without a photo. The cache is kept in
`scripts/.question-images-cache.json` (not in git), so an interrupted run
picks up without repeating API calls. For production, set
`WIKIMEDIA_USER_AGENT` with a contact address.

If `PEXELS_API_KEY` is set in `.env` (see `.env.example`), the remaining
questions can get an illustrative stock photo:

```bash
npm run images:fetch -- --fill-pexels
```

Those photos are marked **Illustrative photo** on the card and carry the
photographer's credit and a link to Pexels. Pexels is never called from the
browser.

### Brand icon

The "Arena" mark (a dark tile, a globe with the USA and a red orbit) is drawn
from real geographic data - state borders from the US Census, the rest of the
world from Natural Earth:

```bash
node scripts/brand/generate-icon.cjs
node scripts/brand/generate-png-icons.cjs
node scripts/brand/generate-og-image.cjs
```

The first writes `public/brand-icon.svg`, the second turns it into the PWA
icons, `favicon.ico` and `email-icon.png`, and the third into the social card
`og-image.png`, so they can never drift apart.

## 🎨 Design

- **Primary**: #FF4655 (vivid red)
- **Secondary**: #FF8B3D (orange)
- **Accent**: #FFD700 (gold)
- **Style**: energetic, gamified, sporty
- Fully responsive, for phones, tablets and desktops

## 🖥️ Server (Vercel)

The source of the server routes is in `server/`, and `npm run build` bundles
them with esbuild into standalone `api/*.js` functions for Vercel.

| Route | What it does |
|---|---|
| `server/daily.ts` | The round of a day |
| `server/leaderboard.ts` | Global leaderboard: reads and saves scores |
| `server/tournament.ts` | Private tournaments and their standings |
| `server/share.ts` | The page a shared link points at - carries the OG tags and sends the player to the game |
| `server/newsletter.ts` | The daily email (cron) or its HTML preview |
| `server/subscribe.ts` | The newsletter signup |
| `server/partner.ts` | Partner rounds: the daily round under a newsletter's own name |
| `server/admin/newsletter.ts` | Protected admin preview and editing of the email |
| `server/license.ts` | Checks whether a license key is active |
| `server/checkout.ts` | Creates a Lemon Squeezy checkout |
| `server/webhook.ts` | Receives the notice when someone buys Pro |
| `server/submissions.ts` | Receives questions that players send in |

> `api/` is generated from `server/` but committed: Vercel finds functions by
> the files in the repository before the build, so without them every `/api`
> route returns 404. Don't edit it by hand; change `server/`, run
> `npm run build:api` and commit `api/` too. The test
> `tests/api-bundles.test.ts` fails when `api/` is out of date.

### Setup

1. **Supabase** (database) - [supabase.com](https://supabase.com) → new project → Settings → API
2. Run the SQL files in `supabase/` once (SQL editor in Supabase), starting with `schema.sql`.
   `admins.sql` holds the list of admins; the owners in `ADMIN_EMAILS` can add more from `/admin/newsletter`
3. **Lemon Squeezy** (payments) - [lemonsqueezy.com](https://www.lemonsqueezy.com) → Settings → API → key
4. Add the environment variables to the Vercel project. The full list is in `.env.example`; the server ones include:

```
SITE_URL=https://your-domain.com
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
ADMIN_EMAILS=you@example.com
LEMON_SQUEEZY_API_KEY=...
LEMON_SQUEEZY_VARIANT_ID=...
LEMON_SQUEEZY_WEBHOOK_SECRET=...
```

> **Important:** these variables have no `VITE_` prefix. Vite would put a
> `VITE_` variable into the JavaScript every visitor downloads, which would
> make the keys public. They are read only on the server.

### Webhook

Lemon Squeezy → Settings → Webhooks → add `https://your-domain.com/api/webhook`
and copy the secret into `LEMON_SQUEEZY_WEBHOOK_SECRET`.

---

## 📄 License

MIT License

---

**Made with ❤️ for fans of sport and geography**
