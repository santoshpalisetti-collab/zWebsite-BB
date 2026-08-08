import { pageContent } from '../../content/pageContent'
import styles from './Agent4Sections.module.css'

export function TickerSection() {
  return (
    <section
      id="brand-ticker"
      className={styles.ticker}
      aria-label="Ingredient commitments"
      data-measurement-id="M-TICKER-010 M-TICKER-020"
      data-asset-key="brand-ticker.surface"
    >
      <span className={styles.transitionTrace} data-measurement-id="M-TICKER-001" aria-hidden="true" />
      <p className={styles.tickerText} data-content-id="C-TICKER-001">{pageContent.ticker.value}</p>
    </section>
  )
}
