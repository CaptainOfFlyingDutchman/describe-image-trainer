import { Sparkles } from 'lucide-react'
import styles from '../styles/EmptyState.module.css'

type EmptyStateProps = {
  onShowAll: () => void
}

export function EmptyState({ onShowAll }: EmptyStateProps) {
  return (
    <main className={styles.empty}>
      <Sparkles size={28} />
      <h1>No cards in this set</h1>
      <p>Try another category or review filter.</p>
      <button type="button" onClick={onShowAll}>
        Show all cards
      </button>
    </main>
  )
}