# The Halcyon Works

A public showcase of the operational systems **Halcyon** builds, where every system
is a working application you can open and use rather than a screenshot of one.

One site, one deploy, five demos. Nothing here is client data.

---

## What is in it

| System | Section | Provenance | Demo |
| --- | --- | --- | --- |
| **Quotation Engine** | Industrial flooring and coatings | Running in production | `/demos/quotation/` |
| **Field Supervisor** | Industrial flooring and coatings | Running in production | `/demos/supervisor/` |
| **Tender Intelligence** | Industrial flooring and coatings | In progress | `/demos/tender/` |
| **Production Counting** | Manufacturing and foundry | Demonstration | `/demos/foundry/` |
| **Command Center** | Any business | Demonstration | `/demos/command-center/` |

**Provenance is stated on every card and never implied.** Three of these are public
rebuilds of systems running for a real client. Two are demonstrations of systems that
have not been deployed for anyone. A visitor who works out for themselves that a
demonstration was presented as delivered work will never call.

---

## The two things that make it work

### 1. Search spans trades and workflows, not just product names

A visitor arrives thinking either "we do pest control" or "we keep retyping
quotations", and both have to return something. So every system carries an
`alsoWorksFor` list of trades alongside its `workflows`, and a match on a trade
Halcyon has never worked in is a first-class result.

Searching `pest control` returns Field Supervisor. `garment` returns Production
Counting. `cashflow` returns Command Center. The matched phrases are shown back on the
card, so the result looks reasoned rather than lucky.

When nothing matches, the page does not say "no results". It says so plainly and asks
what the visitor runs, with their search term pre-filled into the email. That screen is
the most valuable one on the site.

### 2. The demos are embedded, same origin

Each demo is a separate Vite application, built independently and served as a static
sub-application from `/demos/<slug>/`. The showcase embeds it in an iframe inside a
phone or desktop frame.

**Same origin is a requirement, not a convenience.** Every demo keeps its state in
`localStorage`, and Safari partitions third-party storage while Chrome is heading the
same way, so a cross-origin embed would leave the demos unable to remember anything
one click after a visitor started using them. Because the origin is shared, the
showcase's `localStorage` *is* the demo's, which is also how **Reset the demo** works:
the parent clears the keys matching that system's declared prefixes and reloads the
frame.

---

## Layout

```
halcyon-works/
├── src/                      the showcase itself
│   ├── data/catalogue.ts     every system, its copy, its tags, its proof
│   ├── lib/search.ts         the scoring
│   ├── components/           chrome, search, cards, the demo frame
│   └── pages/                Home, System, NotFound
├── demos/                    five independent Vite apps, each with its own deps
│   ├── quotation/  supervisor/  tender/  foundry/  command-center/
├── public/demos/             their built output, committed
└── scripts/
    ├── build-demos.mjs       builds demos/* into public/demos/*
    ├── serve-like-vercel.mjs a local server that matches vercel.json
    └── check.mjs             browser checks over the whole site
```

`public/demos/` is **committed on purpose**. A deploy then only has to build the shell,
instead of running five separate installs on a build machine where any one of them
failing takes the site down.

---

## Running it

```bash
npm install && npm run build:all
```

Then, because `npm run dev` does not serve `public/demos` the way production does:

```bash
npm run build && node scripts/serve-like-vercel.mjs 4200
```

`serve -s dist` will **not** do. It rewrites every path to `index.html`, including
`/demos/quotation/`, which silently turns each embedded demo into the showcase's own
404 page. `scripts/serve-like-vercel.mjs` reproduces the real rule.

### Changing a demo

```bash
node scripts/build-demos.mjs tender    # rebuild one
node scripts/build-demos.mjs           # rebuild all five
```

Then commit the changed files under `public/demos/`.

### Checking it

```bash
node scripts/check.mjs
```

Drives a real browser over the site: every demo boots inside its frame, Reset clears
storage, the Command Center's panels move together, and search returns the right system
for thirteen queries.

---

## Adding a system

1. Put the app in `demos/<slug>/`, with `base: '/demos/<slug>/'` in its Vite config.
   If it uses React Router, use `HashRouter` so it needs no server rewrites of its own.
2. Add the slug to `DEMOS` in `scripts/build-demos.mjs`.
3. Add an entry to `SYSTEMS` in `src/data/catalogue.ts`, including its
   `storagePrefixes` so Reset can clear it.
4. `npm run build:all`.

---

## Rules this repo follows

- **No real client data, ever.** Every company, person, price, invoice and figure in
  every demo is invented. Meridian Industrial Flooring, Kestrel Castings and Ashwood
  Contracts do not exist.
- **`proof` may only carry claims from `halcyon-studio/brand/proof-ledger.md`,**
  verbatim, not rounded and never converted to a percentage. Systems with no ledger
  entry carry no numbers, which is the correct answer rather than a gap to be filled.
- **No em dashes in visible copy.** The one exception is the demo apps' own
  `DEMO — SAMPLE DATA` badge, quoted as it is.
- **No gradients, drop shadows, glow or icons** in the showcase. Gold is for numbers
  and emphasis, never a large fill. This follows halcyon.uno.
- Client demos wear the client's identity (Meridian's blue, Kestrel's blue). Only the
  Command Center wears Halcyon's own obsidian and gold, because it is the one system
  here that is Halcyon's rather than a client's.

---

## Deploying

There is no Vercel CLI in the build environment, so:

```bash
gh repo create halcyon-works --public --source=. --push
```

Then import the repo at vercel.com/new. Vite is detected automatically;
`vercel.json` already carries the SPA rewrite that excludes `/demos/`, and the
`X-Frame-Options: SAMEORIGIN` header on the demos.

---

Powered by Halcyon
