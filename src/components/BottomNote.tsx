import { RotateCcw, Sparkles } from 'lucide-react'
import styles from '../styles/BottomNote.module.css'

type BottomNoteProps = {
  onResetProgress: () => void
}

export function BottomNote({ onResetProgress }: BottomNoteProps) {
  return (
    <section className={styles.bottomNote}>
      <div className={styles.noteIcon}>
        <Sparkles size={18} />
      </div>
      <div>
        <b>Small tip: learn the purpose, not just the word.</b>
        <p>When you know what you want to communicate, the right phrase becomes much easier to recall.</p>
      </div>
      <button type="button" onClick={onResetProgress}>
        <RotateCcw size={14} /> Reset progress
      </button>
    </section>
  )
}