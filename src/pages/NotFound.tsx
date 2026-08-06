import { Link } from 'react-router-dom'
import { Page } from '../components/chrome'

export default function NotFound() {
  return (
    <Page>
      <section className="mx-auto max-w-[1180px] px-6 py-28">
        <span className="goldbar" />
        <h1 className="display mt-6 text-[2.4rem] leading-tight text-offwhite">
          There is nothing at this address.
        </h1>
        <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-stone">
          The page may have been renamed, or the link may have been mistyped.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border border-gold px-6 py-3 text-[0.86rem] text-gold transition-colors hover:bg-golddim/30"
        >
          Back to the systems
        </Link>
      </section>
    </Page>
  )
}
