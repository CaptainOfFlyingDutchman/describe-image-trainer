import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Card } from '../cards'
import styles from '../styles/CardNavigation.module.css'

type CardNavigationProps = {
  deck: Card[]
  index: number
  currentId: number
  onPrevious: () => void
  onNext: () => void
}

export function CardNavigation({ deck, index, currentId, onPrevious, onNext }: CardNavigationProps) {
  return (
    <>
      <div className={styles.navigation}>
        <button type="button" className={styles.navButton} onClick={onPrevious}>
          <ArrowLeft size={16} /> Previous
        </button>
        <div className={styles.dots}>
          {deck.slice(Math.max(0, index - 3), Math.min(deck.length, index + 4)).map(c => (
            <span key={c.id} className={c.id === currentId ? styles.active : ''} />
          ))}
        </div>
        <button type="button" className={`${styles.navButton} ${styles.primary}`} onClick={onNext}>
          Next <ArrowRight size={16} />
        </button>
      </div>
      <div className={styles.keyboardHint}>
        <kbd>SPACE</kbd> reveal answer <kbd>←</kbd>
        <kbd>→</kbd> navigate <kbd>H</kbd> hint
      </div>
    </>
  )
}