import { Link } from 'react-router-dom'
import { PROVENANCE_LABEL, type Provenance, type System } from '../data/catalogue'

export function ProvenanceTag({ value }: { value: Provenance }) {
  const tone =
    value === 'production'
      ? 'border-golddim text-gold'
      : value === 'in-progress'
        ? 'border-smoke text-stone'
        : 'border-smoke text-faint'
  return (
    <span
      className={`mono shrink-0 border px-2 py-1 text-[0.6rem] tracking-[0.14em] uppercase ${tone}`}
    >
      {PROVENANCE_LABEL[value]}
    </span>
  )
}

/**
 * One system.
 *
 * `reasons` are the phrases the visitor's search matched. Showing them is the
 * difference between a list that looks psychic and one that looks like it is
 * guessing, and it teaches people to search by trade as well as by tool.
 */
export function SystemCard({ system, reasons = [] }: { system: System; reasons?: string[] }) {
  return (
    <Link
      to={`/system/${system.slug}`}
      className="group flex flex-col border border-hairline bg-charcoal p-6 transition-colors hover:border-smoke"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="display text-[1.5rem] leading-none text-offwhite transition-colors group-hover:text-gold">
          {system.name}
        </h3>
        <ProvenanceTag value={system.provenance} />
      </div>

      <span className="goldbar mt-4" />

      <p className="mt-4 text-[0.92rem] leading-relaxed text-body">{system.tagline}</p>

      {reasons.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {reasons.map((r) => (
            <span
              key={r}
              className="border border-golddim px-2 py-0.5 text-[0.7rem] text-gold"
            >
              {r}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-6">
        {system.workflows.slice(0, 2).map((w) => (
          <span key={w} className="text-[0.74rem] text-faint">
            {w}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
        <span className="text-[0.78rem] text-stone">
          Branded for {system.client}
        </span>
        <span className="text-[0.8rem] text-gold transition-colors group-hover:text-goldhover">
          Open it
        </span>
      </div>
    </Link>
  )
}
