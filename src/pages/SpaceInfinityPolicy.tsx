import PolicyPage, { ContactCard, PolicySection } from '../components/PolicyPage'
import type { PublishedApp } from '../apps'

/** The Space-App repository keeps a spare copy in play-store/privacy-policy.html. Change both together. */
export default function SpaceInfinityPolicy({ app }: { app: PublishedApp }) {
  return (
    <PolicyPage app={app} effectiveDate="December 29, 2026">
      <section className="policy-lead">
        <p>
          Space Infinity is an app about space. This policy covers the Android app.
        </p>
        <div className="summary-box">
          <strong>The short version</strong>
          <p>
            Space Infinity has no account, no ads and no server of its own. The developer
            does not receive any information about you or your phone.
          </p>
        </div>
      </section>

      <PolicySection number="01" title="What stays on your phone">
        <p>
          The app remembers that you have seen the opening page, and keeps copies of
          content it has downloaded. Android may include this in your phone's own backup.
          Nothing in it says who you are.
        </p>
      </PolicySection>

      <PolicySection number="02" title="Going online">
        <p>
          The app works offline. When there is a connection, it asks GitHub whether there
          is newer content, and downloads new texts, photos and 3D models from there. Like
          any website, GitHub then sees your internet address and basic technical details
          of the request. The app does not add your name, an account or an identifier. If
          newer content includes a photo from another website, that website sees the same.
        </p>
        <p>
          <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement</a>
        </p>
      </PolicySection>

      <PolicySection number="03" title="Motion">
        <p>
          The app uses the phone's motion sensor to move the 3D scenes a little when you
          tilt the phone. The readings are not saved or sent.
        </p>
      </PolicySection>

      <PolicySection number="04" title="Permissions">
        <p>
          Internet access is used to look for newer content as described above. The app
          does not ask for your location, contacts, photos or anything else.
        </p>
      </PolicySection>

      <PolicySection number="05" title="Deleting your data">
        <p>
          Uninstall the app to remove everything it keeps on your phone. The developer
          holds nothing that could be deleted.
        </p>
      </PolicySection>

      <PolicySection number="06" title="Children">
        <p>
          The app does not knowingly collect information from anyone, including children.
        </p>
      </PolicySection>

      <PolicySection number="07" title="Changes and contact">
        <p>
          If the app starts handling data differently, this policy will be updated first.
          For questions about privacy, use the address below.
        </p>
        <ContactCard />
      </PolicySection>
    </PolicyPage>
  )
}
