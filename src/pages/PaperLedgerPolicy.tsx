import PolicyPage, { ContactCard, PolicySection } from '../components/PolicyPage'
import type { PublishedApp } from '../apps'

/** Same wording as the policy inside the app: ledger/src/main/res/raw/privacy_policy.txt. Change both together. */
export default function PaperLedgerPolicy({ app }: { app: PublishedApp }) {
  return (
    <PolicyPage app={app} effectiveDate="December 28, 2026">
      <section className="policy-lead">
        <p>
          PaperLedger is a receipt and expense app. This policy covers the Android app.
        </p>
        <div className="summary-box">
          <strong>The short version</strong>
          <p>
            Your receipts stay on your phone. PaperLedger has no account and no server
            of its own, so the developer never receives your receipts, photos, amounts
            or name. There are no ads.
          </p>
        </div>
      </section>

      <PolicySection number="01" title="What the app keeps on your phone">
        <p>
          The expenses, receipt photos, receipt text, notes, budgets, bills and settings
          you add, and your name if you type it. They are stored in the app's private
          storage and are not part of Android's automatic backup.
        </p>
      </PolicySection>

      <PolicySection number="02" title="Reading receipts">
        <p>
          Google's ML Kit reads the text in your photos on the phone. The photos and the
          text are not sent to Google or to the developer. ML Kit does send Google
          technical data for diagnostics and usage statistics: phone model and Android
          version, app version, an installation or device identifier, and how well the
          feature ran. It is encrypted on the way.
        </p>
        <p>
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>
        </p>
      </PolicySection>

      <PolicySection number="03" title="Buying Pro">
        <p>
          Google Play handles payments. The app learns only whether you own Pro and
          remembers that on the phone. It never sees your card details.
        </p>
        <p>
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>
        </p>
      </PolicySection>

      <PolicySection number="04" title="Files you save or share">
        <p>
          A backup, spreadsheet, PDF or tax pack goes only where you choose to save it. If
          you pick a place such as Google Drive, that service's own privacy policy
          applies. Exports are not encrypted. Backups are encrypted only if you set a
          password.
        </p>
      </PolicySection>

      <PolicySection number="05" title="Permissions">
        <p>
          Notifications are used for reminders, only if you turn them on. Internet access
          is used by Google Play and ML Kit as described above. The app does not ask for
          your location, contacts or all of your photos.
        </p>
      </PolicySection>

      <PolicySection number="06" title="Deleting your data">
        <p>
          Delete an expense in the app to remove it and its photo. Uninstall the app to
          remove everything it keeps on your phone. Files you saved elsewhere stay there
          until you delete them.
        </p>
      </PolicySection>

      <PolicySection number="07" title="Children">
        <p>
          PaperLedger is meant for adults and is not directed at children.
        </p>
      </PolicySection>

      <PolicySection number="08" title="Changes and contact">
        <p>
          If the app starts handling data differently, this policy will be updated first.
          For questions about privacy, use the address below.
        </p>
        <ContactCard />
      </PolicySection>
    </PolicyPage>
  )
}
