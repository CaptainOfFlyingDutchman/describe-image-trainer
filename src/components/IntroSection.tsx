import { Sparkles } from 'lucide-react'
import styles from '../styles/IntroSection.module.css'

type IntroSectionProps = {
  totalCards: number
  knownCount: number
  missedCount: number
}

export function IntroSection({ totalCards, knownCount, missedCount }: IntroSectionProps) {
  return (
    <section className={styles.intro}>
      <div>
        <div className={styles.eyebrow}>
          <Sparkles size={14} /> YOUR PERSONAL PRACTICE SPACE
        </div>
        <h1>
          Say it with <em>confidence.</em>
        </h1>
        <p>Learn the right linker or phrase for every moment in a Describe Image response.</p>
      </div>
      <div className={styles.stats}>
        <div>
          <strong>{totalCards}</strong>
          <span>phrases</span>
        </div>
        <div>
          <strong>{knownCount}</strong>
          <span>mastered</span>
        </div>
        <div>
          <strong>{missedCount}</strong>
          <span>to revisit</span>
        </div>
      </div>
    </section>
  )
}