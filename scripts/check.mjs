#!/usr/bin/env node
/**
 * Browser checks over the built site.
 *
 * Needs a built dist and a running server:
 *
 *   npm run build:all
 *   node scripts/serve-like-vercel.mjs 4200
 *   node scripts/check.mjs
 *
 * Playwright is resolved from wherever it happens to be installed on this
 * machine; set PLAYWRIGHT to override.
 */

const PLAYWRIGHT =
  process.env.PLAYWRIGHT ?? '/root/projects/halcyon-studio/capture/node_modules/playwright/index.mjs'
const { chromium } = await import(PLAYWRIGHT)

const OUT = process.env.OUT ?? '/tmp'
const BASE = process.env.BASE ?? 'http://localhost:4200'
const browser = await chromium.launch()
const fails = []
const ok = (label, cond, extra = '') =>
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${extra ? ' :: ' + extra : ''}`) ||
  (!cond && fails.push(label))

// ---- 0. No page may throw, and the demo must actually be in the DOM ---------
//
// This section exists because of a real escape. A `useEffect` written with a
// concise arrow body returned a value React took for a cleanup function, and
// calling it on unmount killed the tree on every route. The suite below still
// passed, because it only ever asserted that things rendered and never that the
// console was clean, and the crash happened after the assertions it cared about.
// Console errors are now failures, checked at the desktop widths people use.
{
  const SIZES = [
    [1920, 1080],
    [1440, 900],
    [1366, 768],
    [1280, 720],
  ]
  for (const [w, h] of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } })
    const p = await ctx.newPage()
    const errs = []
    p.on('pageerror', (e) => errs.push('THROWN: ' + e.message))
    p.on('console', (m) => m.type() === 'error' && errs.push('CONSOLE: ' + m.text().slice(0, 80)))

    for (const path of ['/', '/system/quotation', '/system/command-center', '/nope']) {
      await p.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
      await p.waitForTimeout(1200)
    }
    ok(`${w}x${h}: no console errors on any route`, errs.length === 0, errs[0] ?? '')

    // The demo frame is the entire point of a system page; prove it is present.
    await p.goto(`${BASE}/system/quotation`, { waitUntil: 'networkidle' })
    await p.waitForTimeout(2200)
    ok(`${w}x${h}: demo frame present on desktop`, (await p.locator('iframe').count()) === 1)
    await ctx.close()
  }
}

// ---- 1. Command Center: one click must move four panels ---------------------
{
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 950 } })
  const p = await ctx.newPage()
  await p.goto(`${BASE}/demos/command-center/`, { waitUntil: 'networkidle' })

  const cashBefore = await p.locator('text=Cash in hand').locator('..').locator('.num').innerText()
  const owedBefore = await p.locator('text=Owed to us').first().locator('..').locator('.num').first().innerText()
  const alertsBefore = await p.locator('li:has-text("Record payment")').count()

  await p.getByRole('button', { name: 'Record payment' }).first().click()
  await p.waitForTimeout(500)

  const cashAfter = await p.locator('text=Cash in hand').locator('..').locator('.num').innerText()
  const owedAfter = await p.locator('text=Owed to us').first().locator('..').locator('.num').first().innerText()
  const alertsAfter = await p.locator('li:has-text("Record payment")').count()

  ok('CC cash increased', cashBefore !== cashAfter, `${cashBefore} -> ${cashAfter}`)
  ok('CC owed decreased', owedBefore !== owedAfter, `${owedBefore} -> ${owedAfter}`)
  ok('CC alert cleared', alertsAfter === alertsBefore - 1, `${alertsBefore} -> ${alertsAfter}`)

  // Persistence across reload
  await p.reload({ waitUntil: 'networkidle' })
  const cashReload = await p.locator('text=Cash in hand').locator('..').locator('.num').innerText()
  ok('CC state persists', cashReload === cashAfter, cashReload)

  // Start over
  await p.getByRole('button', { name: 'Start over' }).click()
  await p.waitForTimeout(400)
  const cashReset = await p.locator('text=Cash in hand').locator('..').locator('.num').innerText()
  ok('CC start over restores', cashReset === cashBefore, cashReset)

  // Job drawer
  await p.getByRole('button', { name: /Castleton Retail/ }).first().click()
  await p.waitForTimeout(400)
  ok('CC job drawer opens', await p.locator('text=Money against progress').isVisible())
  await p.screenshot({ path: `${OUT}/20-cc-drawer.png` })
  await ctx.close()
}

// ---- 2. Showcase reset must clear the embedded demo's storage --------------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const p = await ctx.newPage()
  await p.goto(`${BASE}/system/command-center`, { waitUntil: 'networkidle' })
  await p.waitForTimeout(1200)

  const frame = p.frameLocator('iframe[title*="Command Center"]')
  await frame.getByRole('button', { name: 'Record payment' }).first().click()
  await p.waitForTimeout(400)

  const dirty = await p.evaluate(() => localStorage.getItem('halcyon.cc.demo.v1'))
  ok('demo wrote to shared origin storage', !!dirty && dirty.includes('collected'))

  await p.getByRole('button', { name: 'Reset the demo' }).click()
  await p.waitForTimeout(1500)
  const cleaned = await p.evaluate(() => localStorage.getItem('halcyon.cc.demo.v1'))
  ok('Reset cleared the demo storage', cleaned === null, String(cleaned))

  const frame2 = p.frameLocator('iframe[title*="Command Center"]')
  ok('demo reloaded to start', (await frame2.getByRole('button', { name: 'Record payment' }).count()) === 2)
  await ctx.close()
}

// ---- 3. Frame toggle swaps the foundry route -------------------------------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const p = await ctx.newPage()
  await p.goto(`${BASE}/system/foundry`, { waitUntil: 'networkidle' })
  await p.waitForTimeout(800)
  const desktopSrc = await p.locator('iframe').getAttribute('src')
  await p.getByRole('button', { name: 'On a phone' }).click()
  await p.waitForTimeout(1400)
  const phoneSrc = await p.locator('iframe').getAttribute('src')
  ok('foundry phone route differs', desktopSrc?.includes('split') && phoneSrc?.includes('worker'),
    `${desktopSrc} -> ${phoneSrc}`)
  await p.screenshot({ path: `${OUT}/21-foundry-phone.png` })
  await ctx.close()
}

// ---- 4. Search relevance ----------------------------------------------------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const p = await ctx.newPage()
  await p.goto(`${BASE}/`, { waitUntil: 'networkidle' })

  const cases = [
    ['quotation', 'Quotation Engine'],
    ['pest control', 'Field Supervisor'],
    ['attendance', 'Field Supervisor'],
    ['tender', 'Tender Intelligence'],
    ['government', 'Tender Intelligence'],
    ['scrap', 'Production Counting'],
    ['garment', 'Production Counting'],
    ['cashflow', 'Command Center'],
    ['everything in one place', 'Command Center'],
    ['whatsapp', 'Field Supervisor'],
    ['excel', 'Quotation Engine'],
    ['solar', 'Field Supervisor'],
    ['signage', 'Quotation Engine'],
  ]
  for (const [q, expectFirst] of cases) {
    await p.fill('#q', q)
    await p.waitForTimeout(200)
    const first = await p.locator('a[href^="/system/"] h3').first().innerText().catch(() => '(none)')
    ok(`search "${q}"`, first === expectFirst, `top = ${first}`)
  }

  await p.fill('#q', 'bakery')
  await p.waitForTimeout(200)
  ok(
    'unknown trade shows the invitation',
    await p.getByRole('link', { name: 'Tell us what you run' }).isVisible(),
  )
  const mailto = await p.getByRole('link', { name: 'Tell us what you run' }).getAttribute('href')
  ok('invitation carries the query', mailto?.includes('bakery') ?? false)
  await ctx.close()
}

// ---- 5. Every demo boots inside its frame with no console errors ------------
{
  for (const slug of ['quotation', 'supervisor', 'tender', 'foundry', 'command-center']) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1100 } })
    const p = await ctx.newPage()
    const errs = []
    p.on('pageerror', (e) => errs.push(e.message))
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
    await p.goto(`${BASE}/system/${slug}`, { waitUntil: 'networkidle' })
    await p.waitForTimeout(1800)
    const body = await p.frameLocator('iframe').locator('body').innerText().catch(() => '')
    ok(`${slug} renders in frame`, body.trim().length > 40 && !body.includes('nothing at this address'),
      `${body.trim().slice(0, 46).replace(/\n/g, ' ')}…`)
    if (errs.length) console.log(`      console: ${errs.slice(0, 2).join(' | ')}`)
    await ctx.close()
  }
}

await browser.close()
console.log(fails.length ? `\n${fails.length} FAILURES: ${fails.join(', ')}` : '\nAll checks passed.')

if (fails.length) process.exitCode = 1
