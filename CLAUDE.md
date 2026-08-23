# The Halcyon Works, project context

> **RETIRED, 2026-08-23. Do not commit to this repo.** It was superseded by
> `/root/projects/halcyon-site` on 2026-08-13, but work kept landing here anyway:
> the demo rework of 2026-08-17 and the disclaimer removal of 2026-08-18 both went
> in here rather than into the successor, so halcyon.uno spent ten days serving a
> demo older than the one its own case study linked to. Everything below is kept
> for history. The live showcase is halcyon-site, published to
> halcyon.uno/theworks. See the 2026-08-23 entry in
> `halcyon-studio/ops/decisions.md`.

Public showcase of Halcyon's systems, at `/root/projects/halcyon-works`. Created
2026-08-06. Read `README.md` first for architecture; this file holds the decisions and
the traps.

## What it is for

Sanjith links it from Instagram and LinkedIn. A business owner who has never heard of
Halcyon lands here, searches their own trade, and opens a working application. The goal
of the site is a call, not a follower.

Every piece of copy is written for a reader with **no mutual connection and no prior
knowledge**, because Halcyon is open to clients from any source, not referral only.

## Decisions worth not relitigating

- **Name.** "The Halcyon Works" was chosen over Portfolio, The Floor, Systems Library
  and Atelier. "A works" is a plant; "our works" is a body of work. It extends the
  "Our Work" section already on halcyon.uno.
- **The demos are vendored copies, not the originals.** `demos/quotation` and
  `demos/supervisor` are copies of the two apps in `/root/projects/Halcyon portfolio`,
  which still deploy independently to `halcyon-quotation-demo.vercel.app` and
  `halcyon-supervisor-demo.vercel.app`. **Those older deploys still exist and will
  drift from these copies.** If a demo is changed here, decide whether the standalone
  repo needs the same change, or retire the standalone deploy.
- **`demos/foundry` was rebranded.** It came from `/root/projects/SAC Demo`, which is
  branded for **SAC Engine Components, Gummidipoondi**, a real company. Publishing that
  name would read as "SAC is a Halcyon client". On 2026-08-06 Sanjith chose to rebrand
  it to the invented **Kestrel Castings, Hosur**. The SAC-branded original is untouched
  in its own folder for showing SAC directly. **Never reintroduce the SAC name here.**
- **The Command Center is a new build,** not the Next.js app in
  `/root/projects/halcyon-command-center`. That one is Sanjith's private
  Supabase-backed internal tool. This one is a static, seed-data demonstration of the
  same idea sold to a small business, branded for the invented Ashwood Contracts.
- **Iframes, same origin.** See README. This is not swappable for cross-origin embeds
  without breaking every demo's `localStorage`.

## Traps

- **`serve -s dist` breaks the demos silently.** It rewrites `/demos/quotation/` to the
  showcase's `index.html`, so each embed renders the showcase's own 404 page inside the
  phone frame. It looks like a broken demo, not a broken server. Use
  `node scripts/serve-like-vercel.mjs`.
- **`public/demos/` is build output and is committed.** Editing `demos/<slug>/src`
  changes nothing until `node scripts/build-demos.mjs <slug>` is run and the output is
  committed.
- **Demo React Router apps must use `HashRouter`.** `BrowserRouter` inside
  `/demos/<slug>/` needs per-demo server rewrites that `vercel.json` does not provide.
- **The `foundry` demo has two entry routes.** `#/split` for the desktop frame,
  `#/worker` for the phone frame, via `demoPhone` in the catalogue. The split view is
  unreadable at 390px.

## Copy rules, inherited from halcyon-studio

These are hard gates, not preferences.

- **`proof` in `src/data/catalogue.ts` may only carry claims from
  `/root/projects/halcyon-studio/brand/proof-ledger.md`.** Verbatim. Not rounded, not
  extrapolated, never converted to a percentage ("an hour to under a minute", never
  "98% faster"). Foundry and Command Center have empty `proof` arrays because they have
  no ledger entry, and that is the correct state.
- **Tender must always carry the in-progress qualifier.** The real Tender Intelligence
  app is not finished.
- **No em dashes in visible copy.** Only exception: the demos' own `DEMO — SAMPLE DATA`
  badge, quoted verbatim.
- **Never say "free"** (use "no cost"). **Never lead with AI.** **Use "we", not "I"**,
  except where Sanjith personally does the thing.
- **No invented clients presented as real, no testimonials.** The fictional businesses
  here are labelled as demonstrations everywhere they appear, including in the footer
  of every page and inside every demo.
- **Provenance must stay honest.** `production` / `in-progress` / `demonstration` is
  shown on every card and every detail page. Do not promote a demonstration to
  production because it would read better.

## Design system

Follows halcyon.uno: obsidian `#0C0C0C`, charcoal `#161616`, gold `#C49A38` used
sparingly, teal `#1E7A72` for section labels only, offwhite `#F0EEEA`, stone `#888480`.
Cormorant Garamond for display, Jost for UI, DM Mono for labels and figures.

**No gradients, no drop shadows, no glow, no icons anywhere in the showcase.** Type
scale, whitespace and a large gold number are the visual anchor. The client demos keep
their own identities and their own conventions; do not repaint them to match.

In the Command Center, figures are DM Mono rather than Cormorant. A dashboard is read
by scanning columns of numbers, which wants tabular figures; the serif is for the brand,
not the data.

## Expanding it

Adding a system is four steps, listed in the README. The interesting part is the
catalogue entry: `alsoWorksFor` is what makes the site work for a stranger, so it
should list trades honestly reachable by that workflow, not an aspirational list.
`searchTerms` is invisible and exists to catch the words an owner would actually type,
including the tools they are replacing ("excel", "whatsapp", "tally").
