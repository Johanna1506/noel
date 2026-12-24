import { PARTICIPANTS } from '../config/participants'
import { MOCK_TOKENS } from '../data/mockStore'
import styles from './Screen.module.css'

function devLink(token: string): string {
  const params = new URLSearchParams(window.location.search)
  params.set('p', token)
  return `?${params}${window.location.hash}`
}

export function InvalidLinkScreen() {
  return (
    <main className={`${styles.body} ${styles.centered}`}>
      <div className={styles.middle}>
        <h1 className={styles.bigTitle}>Ce lien ne fonctionne pas</h1>
        <p className={styles.lead}>Scanne à nouveau le QR code de ta carte.</p>
        <p className={styles.lead} lang="en">
          This link doesn't work. Scan the QR code on your card again.
        </p>
        {import.meta.env.DEV && (
          <ul className={styles.links}>
            {Object.entries(MOCK_TOKENS).map(([token, id]) => (
              <li key={token}>
                <a className={styles.secondary} href={devLink(token)}>
                  {PARTICIPANTS.find((p) => p.id === id)?.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
