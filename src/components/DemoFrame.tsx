import { useCallback, useRef, useState } from 'react'
import type { System } from '../data/catalogue'

type Frame = 'phone' | 'desktop'

/**
 * The demo, embedded.
 *
 * The demos are built as separate applications and served from this same
 * origin under /demos/. Same origin is the whole design: every one of them
 * keeps its state in localStorage, and a cross-origin iframe would have that
 * storage partitioned away by Safari and by Chrome's third-party rules. Since
 * it is the same origin, the parent's localStorage *is* the demo's, so Reset
 * can clear the demo's keys directly and reload the frame.
 *
 * The frame also does a plainer job: it puts the visitor in a device. An owner
 * looking at a supervisor app in a full desktop window is not seeing what their
 * supervisor sees.
 */
export function DemoFrame({ system }: { system: System }) {
  const [frame, setFrame] = useState<Frame>(system.defaultFrame)
  const [nonce, setNonce] = useState(0)
  const [loading, setLoading] = useState(true)
  const ref = useRef<HTMLIFrameElement>(null)

  const src = frame === 'phone' && system.demoPhone ? system.demoPhone : system.demo

  const reset = useCallback(() => {
    try {
      const doomed: string[] = []
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i)
        if (key && system.storagePrefixes.some((p) => key.startsWith(p))) doomed.push(key)
      }
      doomed.forEach((k) => localStorage.removeItem(k))
    } catch {
      /* storage blocked; the reload below still returns the demo to its start */
    }
    setLoading(true)
    setNonce((n) => n + 1)
  }, [system.storagePrefixes])

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex items-center gap-1 border border-hairline p-1">
          {(['phone', 'desktop'] as Frame[]).map((f) => (
            <button
              key={f}
              onClick={() => setFrame(f)}
              className={`px-3.5 py-1.5 text-[0.76rem] transition-colors ${
                frame === f ? 'bg-raised text-offwhite' : 'text-faint hover:text-body'
              }`}
            >
              {f === 'phone' ? 'On a phone' : 'On a screen'}
            </button>
          ))}
        </div>

        <button
          onClick={reset}
          className="text-[0.78rem] text-stone transition-colors hover:text-offwhite"
        >
          Reset the demo
        </button>

        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="text-[0.78rem] text-gold transition-colors hover:text-goldhover"
        >
          Open in its own tab
        </a>
      </div>

      <div
        className={`relative border border-hairline bg-charcoal ${
          frame === 'phone' ? 'flex justify-center px-4 py-6 sm:px-6 sm:py-10' : 'p-2 sm:p-3'
        }`}
      >
        {loading && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <span className="label">Loading the application</span>
          </div>
        )}

        <div
          className={
            frame === 'phone'
              ? 'w-full max-w-[390px] overflow-hidden rounded-[26px] border border-smoke bg-white'
              : 'w-full overflow-hidden border border-smoke bg-white'
          }
          style={{ height: frame === 'phone' ? 760 : 720 }}
        >
          <iframe
            key={`${system.slug}-${frame}-${nonce}`}
            ref={ref}
            src={src}
            title={`${system.name} demonstration`}
            onLoad={() => setLoading(false)}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>
      </div>

      <p className="mt-3 text-[0.76rem] leading-relaxed text-faint">
        This is the real application, not a recording. Nothing you do here reaches anyone, and Reset
        puts it back to the start.
      </p>
    </div>
  )
}
