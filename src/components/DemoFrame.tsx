import { useCallback, useEffect, useState } from 'react'
import type { System } from '../data/catalogue'

type Frame = 'phone' | 'desktop'

/** True when the viewport is wide enough to show a device frame beside the page. */
function useIsWide() {
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setWide(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return wide
}

/** Wipe the keys this demo owns. Same origin, so the parent's storage is the demo's. */
function clearStorage(prefixes: string[]) {
  try {
    const doomed: string[] = []
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i)
      if (key && prefixes.some((p) => key.startsWith(p))) doomed.push(key)
    }
    doomed.forEach((k) => localStorage.removeItem(k))
  } catch {
    /* storage blocked; a reload still returns the demo to its start */
  }
}

/**
 * The demo, embedded.
 *
 * Served from this same origin under /demos/, which is not a convenience: every
 * demo keeps its state in localStorage, and a cross-origin iframe would have
 * that partitioned away by Safari. Shared origin is also how Reset works, since
 * the parent's localStorage *is* the demo's.
 *
 * **On a phone there is no inline frame.** These are mobile-first applications,
 * and putting one inside a 306px box on a 390px screen gives you a phone drawn
 * inside a phone, under a page that is also scrolling. Touch cannot tell the two
 * scrolls apart and the app feels broken when it is not. So below 1024px the
 * demo opens full screen instead, where it gets the whole viewport and the only
 * scroll on the page is its own.
 */
export function DemoFrame({ system }: { system: System }) {
  const wide = useIsWide()
  const [frame, setFrame] = useState<Frame>(system.defaultFrame)
  const [nonce, setNonce] = useState(0)
  const [loading, setLoading] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)

  // On a phone the demo always gets the phone route where one exists.
  const effectiveFrame: Frame = wide ? frame : 'phone'
  const src =
    effectiveFrame === 'phone' && system.demoPhone ? system.demoPhone : system.demo

  const reset = useCallback(() => {
    clearStorage(system.storagePrefixes)
    setLoading(true)
    setNonce((n) => n + 1)
  }, [system.storagePrefixes])

  // Lock the page behind the overlay, and let Escape close it.
  useEffect(() => {
    if (!fullscreen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFullscreen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [fullscreen])

  return (
    <div>
      {wide ? (
        <WideControls
          system={system}
          frame={frame}
          setFrame={setFrame}
          reset={reset}
          onFullscreen={() => setFullscreen(true)}
        />
      ) : null}

      {wide ? (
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
              src={src}
              title={`${system.name} demonstration`}
              onLoad={() => setLoading(false)}
              className="h-full w-full border-0"
            />
          </div>
        </div>
      ) : (
        <LaunchCard system={system} onOpen={() => setFullscreen(true)} />
      )}

      {wide && (
        <p className="mt-3 text-[0.76rem] leading-relaxed text-faint">
          This is the real application, not a recording. Nothing you do here reaches anyone, and
          Reset puts it back to the start.
        </p>
      )}

      {fullscreen && (
        <Fullscreen
          system={system}
          src={src}
          onReset={() => {
            clearStorage(system.storagePrefixes)
            setNonce((n) => n + 1)
          }}
          nonce={nonce}
          onClose={() => setFullscreen(false)}
        />
      )}
    </div>
  )
}

function WideControls({
  system,
  frame,
  setFrame,
  reset,
  onFullscreen,
}: {
  system: System
  frame: Frame
  setFrame: (f: Frame) => void
  reset: () => void
  onFullscreen: () => void
}) {
  return (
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

      <button onClick={onFullscreen} className="text-[0.78rem] text-gold transition-colors hover:text-goldhover">
        Full screen
      </button>

      <button onClick={reset} className="text-[0.78rem] text-stone transition-colors hover:text-offwhite">
        Reset the demo
      </button>

      <a
        href={system.demo}
        target="_blank"
        rel="noreferrer"
        className="text-[0.78rem] text-stone transition-colors hover:text-offwhite"
      >
        Open in its own tab
      </a>
    </div>
  )
}

/**
 * What a phone gets instead of an iframe.
 *
 * One large target, above everything else on the page, that says plainly what
 * happens when you press it.
 */
function LaunchCard({ system, onOpen }: { system: System; onOpen: () => void }) {
  return (
    <div className="border border-hairline bg-charcoal p-6">
      <span className="label">The application</span>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-body">
        This is the real thing, running on your phone, filled with invented data. Press anything.
        Nothing you do reaches anyone.
      </p>
      <button
        onClick={onOpen}
        className="mt-6 w-full border border-gold px-6 py-4 text-[0.95rem] text-gold transition-colors active:bg-golddim/40"
      >
        Open the demo
      </button>
      <a
        href={system.demoPhone ?? system.demo}
        target="_blank"
        rel="noreferrer"
        className="mt-3 block w-full border border-hairline px-6 py-3 text-center text-[0.82rem] text-stone transition-colors active:text-offwhite"
      >
        Open in a new tab instead
      </a>
    </div>
  )
}

/** The demo with the entire viewport, and a thin bar to get back out. */
function Fullscreen({
  system,
  src,
  nonce,
  onReset,
  onClose,
}: {
  system: System
  src: string
  nonce: number
  onReset: () => void
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-obsidian">
      <div className="flex shrink-0 items-center gap-3 border-b border-hairline px-4 py-2.5">
        <span className="min-w-0 flex-1 truncate text-[0.82rem] text-body">{system.name}</span>
        <button onClick={onReset} className="shrink-0 text-[0.78rem] text-stone active:text-offwhite">
          Reset
        </button>
        <button
          onClick={onClose}
          className="shrink-0 border border-smoke px-3.5 py-1.5 text-[0.78rem] text-body active:border-gold active:text-gold"
        >
          Close
        </button>
      </div>
      <iframe
        key={`fs-${system.slug}-${nonce}`}
        src={src}
        title={`${system.name} demonstration`}
        className="min-h-0 w-full flex-1 border-0 bg-white"
      />
    </div>
  )
}
