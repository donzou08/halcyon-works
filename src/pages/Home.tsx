import { useMemo, useState } from 'react'
import { NICHES, SYSTEMS } from '../data/catalogue'
import { search } from '../lib/search'
import { NoResults, SearchField } from '../components/Search'
import { SystemCard } from '../components/SystemCard'
import { CONTACT, Page } from '../components/chrome'

export default function Home() {
  const [query, setQuery] = useState('')
  const hits = useMemo(() => search(query), [query])
  const searching = query.trim().length > 0

  return (
    <Page>
      {/* Hero */}
      <section className="mx-auto max-w-[1180px] px-6 pt-16 pb-10 sm:pt-24">
        <div className="max-w-3xl">
          <span className="label">Halcyon, working systems</span>
          <h1 className="display mt-6 text-[2.6rem] leading-[1.06] text-offwhite sm:text-[4rem]">
            Systems we have built.
            <br />
            <span className="text-gold">Open any of them.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-[1rem] leading-relaxed text-body sm:text-[1.08rem]">
            These are not screenshots or a video. Every one is the actual application, running in
            your browser, filled with invented data so you can press anything without breaking
            anything. Use them the way your people would.
          </p>
        </div>

        <div className="mt-14 max-w-3xl">
          <SearchField value={query} onChange={setQuery} />
        </div>
      </section>

      {/* Results, or the catalogue */}
      <section className="mx-auto max-w-[1180px] px-6 pb-10">
        {searching ? (
          hits.length > 0 ? (
            <div className="rise">
              <div className="mb-6 flex items-baseline gap-3 border-b border-hairline pb-4">
                <span className="num text-[1.1rem] text-gold">{hits.length}</span>
                <span className="text-[0.88rem] text-stone">
                  {hits.length === 1 ? 'system' : 'systems'} for “{query}”
                </span>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {hits.map((h) => (
                  <SystemCard key={h.system.slug} system={h.system} reasons={h.reasons} />
                ))}
              </div>
            </div>
          ) : (
            <NoResults query={query.trim()} />
          )
        ) : (
          <div className="space-y-20 pt-6">
            {NICHES.map((niche) => {
              const systems = SYSTEMS.filter((s) => s.niche === niche.slug)
              if (systems.length === 0) return null
              return (
                <div key={niche.slug} id={niche.slug}>
                  <div className="mb-8 flex flex-col gap-4 border-b border-hairline pb-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                      <h2 className="display text-[1.9rem] leading-tight text-offwhite sm:text-[2.3rem]">
                        {niche.name}
                      </h2>
                      <p className="mt-3 text-[0.92rem] leading-relaxed text-stone">
                        {niche.blurb}
                      </p>
                    </div>
                    <span className="num shrink-0 text-[0.78rem] text-faint">
                      {systems.length} {systems.length === 1 ? 'system' : 'systems'}
                    </span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    {systems.map((s) => (
                      <SystemCard key={s.slug} system={s} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* How this works */}
      {!searching && (
        <section className="mx-auto max-w-[1180px] px-6 pt-20">
          <div className="border-t border-hairline pt-12">
            <span className="label">How to read this page</span>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              <Note title="Sorted by trade, useful by workflow">
                The sections above are industries because that is how people look. The tools
                themselves are not industry software. A system that proves a supervisor went to a
                site works the same whether the site is a factory floor or a restaurant kitchen.
              </Note>
              <Note title="Nothing here is real data">
                Every business, person, price and figure in every demonstration is invented. Client
                systems are never shown. Where a demonstration is a rebuild of something running in
                production, the card says so, and where it is not, the card says that too.
              </Note>
              <Note title="Nothing here is off the shelf">
                Each of these was built for one business and its actual working method. What
                transfers between them is the shape of the problem, not the software. Yours would
                be built the same way.
              </Note>
            </div>
          </div>
        </section>
      )}

      {/* Close */}
      <section className="mx-auto max-w-[1180px] px-6 pt-20">
        <div className="border border-hairline bg-charcoal p-8 sm:p-14">
          <span className="goldbar" />
          <h2 className="display mt-6 max-w-2xl text-[2rem] leading-tight text-offwhite sm:text-[2.6rem]">
            The useful conversation is about the job you are doing twice.
          </h2>
          <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-body">
            Not about software. Tell us how the work actually moves through your business, including
            the parts held together by one person who knows where everything is. We will tell you
            what is worth building and what is not.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${CONTACT.email}?subject=Halcyon%20%E2%80%94%20a%20conversation`}
              className="border border-gold px-7 py-3.5 text-[0.88rem] text-gold transition-colors hover:bg-golddim/30"
            >
              Start a conversation
            </a>
            <a
              href={CONTACT.site}
              target="_blank"
              rel="noreferrer"
              className="text-[0.86rem] text-stone transition-colors hover:text-offwhite"
            >
              More about Halcyon
            </a>
          </div>
        </div>
      </section>
    </Page>
  )
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[0.98rem] text-offwhite">{title}</h3>
      <span className="goldbar mt-4" />
      <p className="mt-4 text-[0.88rem] leading-relaxed text-stone">{children}</p>
    </div>
  )
}
