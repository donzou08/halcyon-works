import { useEffect, useRef } from 'react'
import { SUGGESTIONS } from '../lib/search'

/**
 * The search field.
 *
 * Deliberately the largest thing on the page after the headline. A visitor who
 * arrives from a link in a bio has one question, which is "is there anything
 * here for me", and this is the only element that answers it directly. The
 * prompts underneath exist because a blank field with no examples gets typed
 * into by almost nobody.
 */
export function SearchField({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  const ref = useRef<HTMLInputElement>(null)

  // "/" focuses the field, as it does in every tool this audience's children use.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault()
        ref.current?.focus()
      }
      if (e.key === 'Escape' && document.activeElement === ref.current) {
        onChange('')
        ref.current?.blur()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onChange])

  return (
    <div>
      <label htmlFor="q" className="label mb-3 block">
        Search
      </label>
      <div className="relative">
        <input
          id="q"
          ref={ref}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          placeholder="Your trade, or the job you keep doing twice"
          className="searchfield w-full bg-transparent pt-2 pr-16 text-[1.15rem] font-light text-offwhite placeholder:text-faint sm:text-[1.5rem]"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-0 bottom-5 text-[0.8rem] text-faint transition-colors hover:text-offwhite"
          >
            Clear
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
        <span className="mr-1 text-[0.76rem] text-faint">Try</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onChange(s)}
            className="border border-hairline px-3 py-1.5 text-[0.78rem] text-stone transition-colors hover:border-smoke hover:text-offwhite"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * What a visitor sees when their trade is not here yet.
 *
 * This is the most valuable screen on the site and the easiest one to get
 * wrong. Somebody has just told us, in their own words, what they do. The
 * answer is not "no results".
 */
export function NoResults({ query }: { query: string }) {
  const subject = encodeURIComponent(`Halcyon, ${query}`)
  const body = encodeURIComponent(
    `I searched the Halcyon Works for "${query}".\n\nWhat we do:\n\nThe thing we keep doing twice:\n`,
  )
  return (
    <div className="rise border border-hairline bg-charcoal p-8 sm:p-12">
      <span className="goldbar" />
      <h2 className="display mt-6 text-[1.9rem] leading-tight text-offwhite sm:text-[2.4rem]">
        Nothing here for “{query}” yet.
      </h2>
      <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-body">
        Which is worth knowing rather than hiding. Everything on this site started as one business
        describing a job they were doing twice, so if yours is not here, that is the beginning of
        the conversation and not the end of it.
      </p>
      <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-stone">
        Tell us what you run and what part of it is done by hand. We will say whether it is worth
        building, including when the answer is no.
      </p>
      <a
        href={`mailto:sanjith@halcyon.uno?subject=${subject}&body=${body}`}
        className="mt-8 inline-block border border-gold px-6 py-3 text-[0.86rem] text-gold transition-colors hover:bg-golddim/30"
      >
        Tell us what you run
      </a>
    </div>
  )
}
