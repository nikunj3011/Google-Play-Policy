import { Link } from 'react-router-dom'
import Brand from '../components/Brand'
import Footer from '../components/Footer'
import { playUrl, type StickerApp } from '../apps'

const effectiveDate = 'November 3, 2026'

export default function PrivacyPolicy({ app }: { app: StickerApp }) {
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
          <section className="policy-lead">
            <p>
              Evolved DNA (“we,” “us,” or “our”) publishes {app.name} (the “App”).
              This policy explains what information is processed when you use the App,
              why it is processed, and the choices available to you.
            </p>
            <div className="summary-box">
              <strong>At a glance</strong>
              <p>The App does not require an account and Evolved DNA does not operate a server that stores your personal information, sticker activity, contacts, messages, or payment-card details.</p>
            </div>
          </section>

          <PolicySection number="01" title="Information processed by the App">
            <p>
              Sticker images and pack information are included with the App and remain on your device.
              When you choose to add a sticker pack, Android shares the selected pack with WhatsApp through
              the system’s content-provider mechanism. We do not receive your WhatsApp contacts, chats,
              messages, phone number, or the stickers you send.
            </p>
            <p>
              The App stores limited preferences on your device, such as theme choice and whether premium
              access has been recognized. This local information is not sent to an Evolved DNA server and is
              normally removed when you uninstall the App.
            </p>
          </PolicySection>

          <PolicySection number="02" title="Advertising">
            <p>
              The free version may display ads supplied by Google Mobile Ads (AdMob). Google and its partners
              may process information such as your IP address, device and advertising identifiers, general
              location derived from your IP address, ad interactions, and diagnostic data. They use this data
              to deliver and measure ads, prevent fraud, and, where permitted by your choices and local law,
              personalize advertising.
            </p>
            <p>
              You can reset or delete your Android advertising ID and manage ad privacy controls in your device
              settings. Premium access removes ads from the App, but does not change purchase records maintained
              by Google Play.
            </p>
          </PolicySection>

          <PolicySection number="03" title="Purchases and premium access">
            <p>
              Optional premium access is a one-time in-app purchase processed by Google Play Billing. Google
              processes your payment information. The App receives purchase status, product and transaction
              information needed to unlock or restore premium access; we do not receive your full payment-card
              number. Google Play may restore the purchase after reinstalling when you use the same eligible
              Google account.
            </p>
          </PolicySection>

          <PolicySection number="04" title="Third-party services">
            <p>The App interacts with services governed by their own privacy terms:</p>
            <ul>
              <li><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a> — Google Mobile Ads and Google Play Billing</li>
              <li><a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">How Google uses information for advertising</a></li>
              <li><a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noreferrer">WhatsApp Privacy Policy</a> — when you choose to add or use sticker packs</li>
            </ul>
            <p>We do not sell your personal information. Third-party processing described above is subject to the provider’s terms and your regional consent choices.</p>
          </PolicySection>

          <PolicySection number="05" title="Retention, deletion, and security">
            <p>
              Because Evolved DNA does not maintain an account or backend database for the App, we have no
              app-account data to delete. You can clear local App data through Android settings or uninstall the
              App. Google retains purchase and advertising data according to its own policies and legal duties;
              requests concerning that data should be directed to Google.
            </p>
            <p>
              We use the protections provided by Android and Google Play and keep dependencies updated. No
              method of electronic processing is completely secure, so absolute security cannot be guaranteed.
            </p>
          </PolicySection>

          <PolicySection number="06" title="Children’s privacy">
            <p>
              The App is a general-audience sticker utility and is not directed to children under 13. We do not
              knowingly collect personal information directly from children. If you believe a child has provided
              personal information to us, contact us so we can investigate and take appropriate action.
            </p>
          </PolicySection>

          <PolicySection number="07" title="International users and your rights">
            <p>
              Third-party providers may process information in countries other than yours. Depending on where
              you live, you may have rights to access, correct, delete, restrict, or object to processing of your
              personal information. Since we do not maintain user accounts or a personal-data server for the App,
              most requests about ads or purchases must be made directly to Google. You may still contact us for help.
            </p>
          </PolicySection>

          <PolicySection number="08" title="Changes and contact">
            <p>
              We may update this policy when the App, third-party services, or legal requirements change. The
              effective date above identifies the latest revision. Material changes will be published at this URL.
            </p>
            <div className="contact-card">
              <span>Privacy questions</span>
              <a href="mailto:nikunjrathod3011@gmail.com">nikunjrathod3011@gmail.com</a>
              <small>Evolved DNA · New Brunswick, Canada</small>
            </div>
          </PolicySection>

          <p className="independence-note">
            {app.name} is an independent fan-made sticker utility. Evolved DNA is not affiliated with or endorsed
            by the owners of the characters, games, trademarks, WhatsApp, or Google.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  )
}

function PolicySection({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="policy-section">
      <div className="policy-section-title"><span>{number}</span><h2>{title}</h2></div>
      <div className="policy-section-body">{children}</div>
    </section>
  )
}
