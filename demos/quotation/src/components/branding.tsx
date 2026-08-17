/**
 * Branding chrome.
 *
 * Two marks live here and they are deliberately different in weight:
 *
 *  - `MeridianLogo` is the *client's* identity. It owns the screen.
 *  - `PoweredByHalcyon` is the builder's signature: small, muted, and plain
 *    text — never a link, so a field user can't tap out of the tool by accident.
 *
 * `DemoBadge` is not branding; it's a safety label. It must be visible on every
 * screen so nobody in a meeting mistakes this for a live production system.
 */

/** Meridian's mark — a layered-floor emblem plus the company wordmark. */
export function MeridianLogo({
  className = '',
  tone = 'dark',
}: {
  className?: string
  tone?: 'dark' | 'light'
}) {
  const text = tone === 'light' ? 'text-white' : 'text-brand-800'
  const sub = tone === 'light' ? 'text-white/70' : 'text-slate-500'
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
          tone === 'light' ? 'bg-white/15' : 'bg-brand-600'
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z"
            stroke={tone === 'light' ? '#fff' : '#fff'}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="m3 13 9 4.5L21 13"
            stroke={tone === 'light' ? '#fff' : '#fff'}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
          <path
            d="m3 17.5 9 4.5 9-4.5"
            stroke={tone === 'light' ? '#fff' : '#fff'}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block text-[1.05rem] font-extrabold tracking-tight ${text}`}>Meridian</span>
        <span className={`block text-[0.58rem] font-semibold tracking-[0.2em] ${sub}`}>
          INDUSTRIAL FLOORING
        </span>
      </span>
    </div>
  )
}

/**
 * Builder signature. Currently renders nothing.
 *
 * Turned off on Sanjith's instruction, 2026-08-10: the demos are used as
 * product creative, and a builder credit sitting inside the product reads as a
 * watermark on somebody else's software. Provenance is stated on the works
 * site around the demo instead, which is where a visitor is actually reading.
 *
 * Left as a component rather than deleted so every call site stays valid and
 * turning it back on is one return statement.
 */
export function PoweredByHalcyon({ className: _className = '' }: { className?: string }) {
  return null
}

/**
 * Sample-data indicator. Currently renders nothing.
 *
 * Turned off on the same instruction. The badge made a finished application
 * look like a mockup, which is the opposite of what these screens are for. The
 * data is still entirely invented (see `data/seed.ts`), and the works site says
 * so on the page that frames the demo.
 */
export function DemoBadge() {
  return null
}

/** Spacer that used to keep content clear of the fixed DemoBadge. */
export function DemoBadgeSpacer() {
  return null
}
