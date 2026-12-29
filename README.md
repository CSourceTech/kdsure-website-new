# KD Sure — immersive skyline experience

The new website for **KD Sure** (kdsure.com): an interactive way to explore high-rise
homes across Noida and Greater Noida West, shortlist projects, test returns and talk
to the team. It replaces the public React SPA with a server-rendered Next.js site.

## What is live

- **Home** — 3D sky-blue skyline hero, Fit Finder teaser, sky-blue interactive map, six spotlight projects, tower demo feature, ROI teaser, FAQs.
- **Skyline map** (`/explore`) — sector-level grouped pins → project pins → snapshot card, powered by MapLibre and OpenFreeMap Positron (recoloured with the sky palette).
- **Projects** (`/projects`, `/projects/[slug]`) — all 31 projects from KD Sure's public snapshot, search/filter by sector and BHK, gallery, highlights, brochure links, Google Maps location, contextual WhatsApp/email/call actions.
- **3D Tower Experience** (inside every project page) — orbitable concept tower with 24 clickable floors, cutaway of the active floor, and a guided sample 3 BHK interior (living room, fireplace view, window view, animated curtains).
- **Fit Finder** (`/find`) — five-step guided brief; rule-based matching with plain-language reasons; plot brief path captures demand honestly while plot listings are unavailable.
- **ROI studio** (`/roi-calculator`) — apartment mode with EMI, amortisation, rent, exit value, XIRR and ± exit-value scenarios; plot mode with holding costs and exit-rate scenarios.
- **About / Contact** — published contact details and a WhatsApp/email enquiry form.

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript, Tailwind CSS v4
- React Three Fiber, Drei and Three.js for the skyline, tower and interior scenes
- MapLibre GL JS for the geographic map; the worker is served from `public/maplibre-gl-worker.js`
- Lucide icons, no UI kit

## Run locally

Use **Node 22** (`.nvmrc`). This machine's default Node is older; for example:

```bash
export PATH=/usr/local/opt/node@22/bin:$PATH
export npm_config_prefix=/usr/local
node /usr/local/lib/node_modules/npm/bin/npm-cli.js install
node node_modules/next/dist/bin/next dev -p 3000
```

On a normal machine with Node 22 active, `npm install` and `npm run dev` work.

```bash
npm run build     # production build
npm run lint      # eslint
npx tsc --noEmit  # type check
```

## Project data & content rules

`src/data/projects.ts` is a snapshot generated from the JavaScript bundle published
on kdsure.com on **29 December 2026**:

- 31 apartment projects, 6 sectors, 31 linked brochure URLs.
- Names, images, configurations, size ranges, rate cards, possession text and project
  highlights are reproduced from that public listing.
- Project images were downloaded once and optimised to local JPEGs in
  `public/projects/<id>/` (max 1440 px, quality 74) so the site does not hotlink every
  render from the old site. Brochures still open from kdsure.com.
- Project-level rates × sizes are **indicative**, not unit quotes. No unit-level
  availability, RERA number or final all-in price was published, so none is shown.
- Map coordinates are approximate sector centres with small deterministic offsets.
  Every project's “Open location on Google Maps” link uses KD Sure's own published link.
- `public/projects` images, project names, brochures and descriptions belong to their
  respective developers and are used for the project's own listings.

The 3D tower, floor positions and sample 3BHK interior are **representative concept
visualisations**, not any project's sanctioned plan. The 24-floor count and unit
positions are demo values.

## Not built yet / needs real inputs

- **Plot inventory** — KD Sure's public list has no plots. The plot path in the Fit Finder captures a qualified brief; no plot listings are invented. Once a verified plot sheet/masterplan exists, add a plot data model, plot map and plot explorer.
- **Floor-by-floor inventory** — current prices/availability are project-level. A verified feed (floor, unit, type, area, facing, status, price) would let the tower show real availability and real floor plans instead of the concept demo.
- **High-fidelity 3D assets** — current buildings are procedural. Real floor plans/CAD/BIM/GLB files from the developer are needed for faithful tower and interior models.
- **Lead storage** — contact and WhatsApp actions work, but enquiries are not yet persisted or emailed. Add Supabase (or another CRM) plus a staff inventory screen.
- **REA reference analysis** — pending live demo URLs for the Instagram references. REA works on running browser pages via CDP, not on reel videos.

## Reference links

- Public list analysed: <https://kdsure.com>
- Design references supplied by the client: Instagram reels by Lumen Studio and Veltrix Digital Global (technique inspiration only; no assets or code copied).