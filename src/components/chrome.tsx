import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

export const CONTACT = {
  email: 'sanjith@halcyon.uno',
  site: 'https://halcyon.uno',
  founder: 'Sanjith Dhandapani',
}

/**
 * React Router keeps scroll position across routes; a new page should start at
 * the top.
 *
 * The body here must stay a block. Written as `useEffect(() => window.scrollTo(0, 0))`
 * the arrow returns whatever scrollTo yields, React takes that as the cleanup
 * function and calls it on unmount, and the whole tree dies with "destroy is not
 * a function". Because this component sits above every route, that took down
 * every page on the site, including the ones with no demo on them.
 */
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 4.5 26.4 10.5v12L16 28.5 5.6 22.5v-12L16 4.5Z"
        stroke="#c49a38"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M12.4 11.6v8.8M19.6 11.6v8.8M12.4 16h7.2"
        stroke="#c49a38"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-obsidian/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] items-center gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <Mark />
          <span className="leading-none">
            <span className="block text-[0.72rem] tracking-[0.3em] text-offwhite">HALCYON</span>
            <span className="display mt-1 block text-[0.9rem] tracking-wide text-stone">
              The Works
            </span>
          </span>
        </Link>

        <nav className="ml-auto flex items-center gap-6">
          <a
            href={CONTACT.site}
            target="_blank"
            rel="noreferrer"
            className="hidden text-[0.82rem] text-stone transition-colors hover:text-offwhite sm:block"
          >
            halcyon.uno
          </a>
          <a
            href={`mailto:${CONTACT.email}?subject=Halcyon%20%E2%80%94%20a%20conversation`}
            className="border border-smoke px-4 py-2 text-[0.8rem] text-body transition-colors hover:border-gold hover:text-gold"
          >
            Start a conversation
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline">
      <div className="mx-auto max-w-[1180px] px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Mark size={22} />
              <span className="text-[0.68rem] tracking-[0.3em] text-offwhite">HALCYON</span>
            </div>
            <p className="mt-4 max-w-sm text-[0.86rem] leading-relaxed text-stone">
              We build operational systems for businesses that have outgrown the spreadsheet and
              have no interest in buying software built for somebody else.
            </p>
          </div>

          <div>
            <div className="label mb-3">Contact</div>
            <a
              href={`mailto:${CONTACT.email}`}
              className="block text-[0.86rem] text-body transition-colors hover:text-gold"
            >
              {CONTACT.email}
            </a>
            <a
              href={CONTACT.site}
              target="_blank"
              rel="noreferrer"
              className="mt-2 block text-[0.86rem] text-body transition-colors hover:text-gold"
            >
              halcyon.uno
            </a>
            <p className="mt-3 text-[0.8rem] text-faint">{CONTACT.founder}, Founder</p>
          </div>

          <div>
            <div className="label mb-3">About these demos</div>
            <p className="text-[0.82rem] leading-relaxed text-stone">
              Every company, person, price and figure in every demonstration on this site is
              invented. Nothing here is client data, and nothing here is a live system.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-hairline pt-6 text-[0.74rem] text-faint">
          Halcyon, Chennai. In-person in Tamil Nadu, and over a call anywhere in India.
        </div>
      </div>
    </footer>
  )
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      {children}
      <Footer />
    </div>
  )
}
