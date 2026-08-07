import { Link, Navigate, useParams } from 'react-router-dom'
import {
  PROVENANCE_NOTE,
  SYSTEMS,
  nicheBySlug,
  systemBySlug,
} from '../data/catalogue'
import { DemoFrame } from '../components/DemoFrame'
import { ProvenanceTag, SystemCard } from '../components/SystemCard'
import { CONTACT, Page } from '../components/chrome'

export default function SystemPage() {
  const { slug } = useParams()
  const system = slug ? systemBySlug(slug) : undefined
  if (!system) return <Navigate to="/" replace />

  const niche = nicheBySlug(system.niche)
  const siblings = SYSTEMS.filter((s) => s.slug !== system.slug).slice(0, 2)

  return (
    <Page>
      <article className="mx-auto max-w-[1180px] px-6">
        {/* Title. Kept short on a phone so the application is not buried under
            preamble: on a 390px screen every extra paragraph here is another
            screenful between the visitor and the thing they came to press. */}
        <header className="pt-6 pb-6 sm:pt-12 sm:pb-10">
          <Link
            to="/"
            className="text-[0.8rem] text-stone transition-colors hover:text-offwhite"
          >
            All systems
          </Link>

          <div className="mt-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 sm:mt-8">
            <div className="max-w-3xl">
              {niche && <span className="label">{niche.name}</span>}
              <h1 className="display mt-3 text-[2rem] leading-[1.05] text-offwhite sm:mt-5 sm:text-[3.4rem]">
                {system.name}
              </h1>
              <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-body sm:mt-6 sm:text-[1.02rem]">
                {system.tagline}
              </p>
            </div>
            <ProvenanceTag value={system.provenance} />
          </div>
        </header>

        {/* The demo, as high up the page as it can go */}
        <section className="pb-10 sm:pb-14">
          <DemoFrame system={system} />

          <p className="mt-6 max-w-2xl border-l border-smoke pl-5 text-[0.86rem] leading-relaxed text-stone">
            {PROVENANCE_NOTE[system.provenance]}
          </p>
        </section>

        {/* What to try */}
        <section className="border-t border-hairline pt-12">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="label">Try this</span>
              <ol className="mt-7 space-y-6">
                {system.tryThis.map((step, i) => (
                  <li key={step} className="flex gap-5">
                    <span className="num shrink-0 text-[1.5rem] leading-none text-gold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[0.94rem] leading-relaxed text-body">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <span className="label">What it does</span>
              <ul className="mt-7 space-y-4">
                {system.does.map((d) => (
                  <li key={d} className="flex gap-4 border-b border-hairline pb-4 last:border-0">
                    <span className="goldbar mt-3 shrink-0" />
                    <span className="text-[0.92rem] leading-relaxed text-body">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* The problem */}
        <section className="mt-20 border-t border-hairline pt-12">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="label">Before</span>
              <p className="mt-7 text-[1rem] leading-relaxed text-body">{system.problem}</p>
            </div>
            <div>
              <span className="label">What it takes off the desk</span>
              <ul className="mt-7 space-y-3">
                {system.replaces.map((r) => (
                  <li key={r} className="text-[0.95rem] text-stone">
                    {r}
                  </li>
                ))}
              </ul>

              {system.proof.length > 0 && (
                <div className="mt-10">
                  <span className="label">
                    {system.provenance === 'in-progress'
                      ? 'From the system being built'
                      : 'From the system in production'}
                  </span>
                  <div className="mt-6 grid grid-cols-3 divide-x divide-hairline border-y border-hairline">
                    {system.proof.map((p) => (
                      <div key={p.label} className="px-3 py-5 first:pl-0">
                        <div className="num text-[1.15rem] leading-tight text-gold">{p.value}</div>
                        <div className="mt-2 text-[0.72rem] leading-snug text-faint">{p.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[0.76rem] leading-relaxed text-faint">
                    Figures from the client system this demonstration was rebuilt from.
                    {system.provenance === 'in-progress'
                      ? ' That system is still being built, so read them as the current state and not a finished result.'
                      : ' Methodology available on request.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Transfer */}
        <section className="mt-20 border-t border-hairline pt-12">
          <div className="max-w-3xl">
            <span className="label">The same shape elsewhere</span>
            <h2 className="display mt-6 text-[1.9rem] leading-tight text-offwhite sm:text-[2.3rem]">
              This was built for {system.client}. It is not flooring software, or foundry software.
            </h2>
            <p className="mt-5 text-[0.96rem] leading-relaxed text-body">
              What makes it useful is the workflow underneath, and that workflow runs in businesses
              that have nothing else in common. If one of these is what your week looks like, the
              system is most of the way there already.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {system.alsoWorksFor.map((a) => (
              <span
                key={a}
                className="border border-hairline px-3.5 py-2 text-[0.82rem] text-stone"
              >
                {a}
              </span>
            ))}
          </div>
        </section>

        {/* Close */}
        <section className="mt-20">
          <div className="border border-hairline bg-charcoal p-8 sm:p-12">
            <span className="goldbar" />
            <h2 className="display mt-6 max-w-2xl text-[1.8rem] leading-tight text-offwhite sm:text-[2.2rem]">
              Would this work for you, with your names on it?
            </h2>
            <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-body">
              Describe how the job actually moves through your business. Not what software you want,
              what the work is. We will tell you what it would take, and whether it is worth doing.
            </p>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Halcyon, ${system.name}`)}&body=${encodeURIComponent(
                `I looked at the ${system.name} demonstration.\n\nWhat we do:\n\nHow we handle this today:\n`,
              )}`}
              className="mt-8 inline-block border border-gold px-6 py-3.5 text-[0.86rem] text-gold transition-colors hover:bg-golddim/30"
            >
              Start a conversation
            </a>
          </div>
        </section>

        {/* Next */}
        <section className="mt-20 border-t border-hairline pt-12">
          <span className="label">Also here</span>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {siblings.map((s) => (
              <SystemCard key={s.slug} system={s} />
            ))}
          </div>
        </section>
      </article>
    </Page>
  )
}
