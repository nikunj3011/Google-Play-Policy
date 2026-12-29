import { Link } from 'react-router-dom'
import Brand from './Brand'
import Footer from './Footer'
import { playUrl, type PublishedApp } from '../apps'

type Props = {
  app: PublishedApp
  effectiveDate: string
  children: React.ReactNode
}

/** The page around every policy: the app's details on one side and the policy text on the other. */
export default function PolicyPage({ app, effectiveDate, children }: Props) {
  return (
    <div className="site-shell policy-shell" style={{ '--accent': app.accent } as React.CSSProperties}>
      <header className="nav-wrap">
        <Brand />
        <Link className="text-link" to="/">All policies <span aria-hidden="true">↗</span></Link>
      </header>

      <main className="policy-layout">
        <aside className="policy-aside">
          <div className="policy-app-mark" aria-hidden="true"><span /></div>
          <span className="kicker">Privacy policy</span>
          <h1>{app.name}</h1>
          <p className="package-name">{app.packageName}</p>
          <div className="effective-date">
            <span>Effective</span>
            <strong>{effectiveDate}</strong>
          </div>
          <a className="store-button" href={playUrl(app.packageName)} target="_blank" rel="noreferrer">
            View on Google Play <span>↗</span>
          </a>
        </aside>

        <article className="policy-copy">
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}

export function PolicySection({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="policy-section">
      <div className="policy-section-title"><span>{number}</span><h2>{title}</h2></div>
      <div className="policy-section-body">{children}</div>
    </section>
  )
}

export function ContactCard() {
  return (
    <div className="contact-card">
      <span>Privacy questions</span>
      <a href="mailto:nikunjrathod3011@gmail.com">nikunjrathod3011@gmail.com</a>
      <small>Evolved DNA · New Brunswick, Canada</small>
    </div>
  )
}
