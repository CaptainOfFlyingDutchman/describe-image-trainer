import { Moon, Sun } from 'lucide-react'
import type { Theme } from '../theme'
import styles from '../styles/Topbar.module.css'

type TopbarProps = {
  knownCount: number
  totalCards: number
  progress: number
  theme: Theme
  onToggleTheme: () => void
}

export function Topbar({ knownCount, totalCards, progress, theme, onToggleTheme }: TopbarProps) {
  const themeLabel = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'

  return (
    <header className={styles.topbar}>
      <a className={styles.brand} href="#">
        <span className={styles.brandMark}>DI</span>
        <span>
          Describe Image <small>LANGUAGE TRAINER</small>
        </span>
      </a>
      <div className={styles.topbarActions}>
        <div className={styles.topProgress}>
          <div className={styles.progressCopy}>
            <span>Mastery</span>
            <b>
              {knownCount} / {totalCards}
            </b>
          </div>
          <div className={styles.progressTrack}>
            <div style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button
          type="button"
          className={styles.themeToggle}
          title={themeLabel}
          aria-label={themeLabel}
          onClick={onToggleTheme}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  )
}