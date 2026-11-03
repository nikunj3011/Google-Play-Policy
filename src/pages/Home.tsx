import { Link } from 'react-router-dom'
import Brand from '../components/Brand'
import Footer from '../components/Footer'
import { apps, playUrl } from '../apps'

export default function Home() {
  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <Brand />
        <a
          className="text-link"
          href="https://play.google.com/store/apps/developer?id=Evolved+DNA"
          target="_blank"
          rel="noreferrer"
        >
          View on Google Play <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="apps-section" aria-labelledby="apps-heading">
          <div className="section-heading">
            <div>
              <span className="kicker">Our apps</span>
              <h2 id="apps-heading">Choose your privacy policy</h2>
            </div>
            <span className="count">{apps.length} apps</span>
          </div>

          <div className="app-grid">
            {apps.map((app, index) => (
              <article className="app-card" key={app.slug} style={{ '--accent': app.accent } as React.CSSProperties}>
                <div className="card-number">0{index + 1}</div>
                <div className="app-icon" aria-hidden="true"><span /></div>
                <h3>{app.shortName}</h3>
                <code>{app.packageName}</code>
                <div className="card-actions">
                  <Link to={`/privacy/${app.slug}`}>Read policy <span>→</span></Link>
                  <a href={playUrl(app.packageName)} target="_blank" rel="noreferrer" aria-label={`${app.name} on Google Play`}>Play Store ↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
