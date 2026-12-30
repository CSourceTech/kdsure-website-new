# KD Sure — immersive skyline experience

The new website for **KD Sure** (kdsure.com): an interactive way to explore high-rise
homes across Noida and Greater Noida West, shortlist projects, test returns and talk
to the team. It replaces the public React SPA with a server-rendered Next.js site.

## What is live

- **Home** (`/`) — immersive sky-blue foyer with an editorial white panel, a live 3D
  skyline of nine towers (hover or click a tower to open its residence), featured
  address, new-address cards, a sector-filterable collection of all 31 residences,
  and shortcuts into the Fit Finder, skyline map and ROI studio.
- **Property page** (`/projects/[slug]`) — rebuilt around a cloudscape hero with a
  concept tower, a facts strip, a 10-level interactive cutaway showroom with floor
  rail, representative floor plan modal and quick room entry, then editorial details,
  gallery, location and a sticky enquiry card.
- **Interior tour** — full-screen, DOM/CSS architectural scenes for six rooms
  (living, dining & kitchen, balcony, bedroom, bath, foyer) with room hotspots,
  Living/Private tabs, previous/next and keyboard navigation, About/Gallery/Floor plan
  overlays, ambient sound (WebAudio, off by default) and fullscreen.
- **About** (`/about`) — pinstripe editorial page with oversized Jost/Instrument Serif
  type, real snapshot statistics, numbered services, approach, honest limits and a
  fixed section dot nav.
- **Skyline map** (`/explore`) — sector-level grouped pins → project pins → snapshot
  card, powered by MapLibre and OpenFreeMap Positron (recoloured with the sky palette).
- **Projects index** (`/projects`) — all 31 projects from KD Sure's public snapshot,
  search/filter by sector and BHK, gallery, highlights, brochure links, Google Maps
  location, contextual WhatsApp/email/call actions.
- **Fit Finder** (`/find`) — five-step guided brief; rule-based matching with
  plain-language reasons; plot brief path captures demand honestly while plot listings
  are unavailable.
- **ROI studio** (`/roi-calculator`) — apartment mode with EMI, amortisation, rent,
  exit value, XIRR and ± exit-value scenarios; plot mode with holding costs and
  exit-rate scenarios.
- **Contact** (`/contact`) — published contact details and a WhatsApp/email enquiry
  form.

All WebGL scenes are wrapped in a capability guard with static CSS/SVG fallbacks, so
the skyline, property hero and floor showroom remain usable when WebGL is blocked or
unavailable. The legacy tools pages keep their original light-blue styling under the
shared header/footer and ink palette.

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript, Tailwind CSS v4
- Type: Jost (primary theme), Instrument Serif (italic accents), Manrope + Sora (legacy tools), JetBrains Mono (labels)
- React Three Fiber, Drei and Three.js for the skyline, tower, showroom and cloud-tower scenes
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

The 3D towers are clad with real project photography: `public/scenes/facade-*.jpg`
are cropped from KD Sure's own covers (VVIP, Brook & Rivulet, Civitech Strings,
Amrapali Leisure Park), seamless-wrapped vertically and colour-graded to one shared
champagne-stone / sky-blue-glass palette. The same four textures and corner chrome
are used by the home skyline, the property concept tower and the no-WebGL fallbacks,
so every building reads as one cohesive development.

The 3D skyline, cloud tower, 10-floor showroom cutaway, representative floor plan and
six-room interior tour are **concept visualisations**, not any project's sanctioned
plans. Floor positions, unit layouts, room sizes and showroom levels are demo values
and are labelled as representative throughout the interface. No unit-level
availability, prices, RERA number or sanctioned plan is invented.

## Not built yet / needs real inputs

- **Plot inventory** — KD Sure's public list has no plots. The plot path in the Fit Finder captures a qualified brief; no plot listings are invented. Once a verified plot sheet/masterplan exists, add a plot data model, plot map and plot explorer.
- **Floor-by-floor inventory** — current prices/availability are project-level. A verified feed (floor, unit, type, area, facing, status, price) would let the tower show real availability and real floor plans instead of the concept demo.
- **High-fidelity 3D assets** — tower facades now use real project photography, but the building geometry, showroom and interiors are still procedural. Real floor plans/CAD/BIM/GLB files from the developer are needed for faithful tower geometry and interior models.
- **Lead storage** — contact and WhatsApp actions work, but enquiries are not yet persisted or emailed. Add Supabase (or another CRM) plus a staff inventory screen.

## Design references

Techniques only; no assets, copy or code were copied. Theme mapping:

| Reference | Applied to |
| --- | --- |
| `zestful-flows-774981.framer.app` | Overall theme: warm cream, ink, Jost light display type, pill CTAs |
| `caldren.framer.website` | Home multi-building hero: sky-blue band with tower skyline and editorial white panel |
| `skyline-estate.framer.website` | Property page: cloudscape hero, concept tower, showroom and editorial details |
| `avenlo.framer.website` | About page: pinstriped white canvas, oversized type, numbered services, dot nav |
| `the-residence.framer.website` | Floor selector + “Enter residence” full-screen interior tour |

- Public list analysed: <https://kdsure.com>