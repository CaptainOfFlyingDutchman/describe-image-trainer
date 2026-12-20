import { ArrowRight, Check, CircleHelp } from 'lucide-react'
import type { Card } from '../cards'
import cardStyles from '../styles/StudyCard.module.css'
import styles from '../styles/MultipleChoiceCard.module.css'

type MultipleChoiceCardProps = {
  current: Card
  options: Card[]
  choice: string | null
  showHint: boolean
  onAnswer: (card: Card) => void
  onNext: () => void
  onToggleHint: () => void
}

export function MultipleChoiceCard({
  current,
  options,
  choice,
  showHint,
  onAnswer,
  onNext,
  onToggleHint,
}: MultipleChoiceCardProps) {
  return (
    <div className={cardStyles.studyCard}>
      <div className={cardStyles.promptLabel}>WHEN SHOULD YOU USE THIS?</div>
      <h3>{current.meaning}</h3>
      <div className={cardStyles.thinkDivider}>
        <span>YOUR TURN</span>
      </div>
      <div className={styles.mcTurnArea}>
        <p className={styles.mcTurnPrompt}>Choose the phrase that best matches this situation.</p>
        <div className={styles.choices}>
          {options.map((c, i) => (
            <button
              key={c.id}
              type="button"
              disabled={!!choice}
              onClick={() => onAnswer(c)}
              className={`${styles.choice} ${choice === String(c.id) ? (c.id === current.id ? styles.correct : styles.wrong) : choice && c.id === current.id ? styles.correct : ''}`}
            >
              <span>{String.fromCharCode(65 + i)}</span>
              {c.term}
              {choice && c.id === current.id && <Check size={17} />}
            </button>
          ))}
        </div>
        {choice && (
          <div className={`${styles.feedback} ${choice === String(current.id) ? styles.good : styles.bad}`}>
            <b>{choice === String(current.id) ? 'Exactly right!' : `The best answer is “${current.term}”.`}</b>
            <p>{current.meaning}</p>
            <em>{current.example}</em>
            <button type="button" onClick={onNext}>
              Next question <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
      {!choice && (
        <div className={cardStyles.cardFoot}>
          <button type="button" onClick={onToggleHint}>
            <CircleHelp size={15} /> {showHint ? 'Hide hint' : 'Need a hint?'}
          </button>
          {showHint && (
            <span className={cardStyles.hintText}>
              Think about the purpose: are you adding, contrasting, sequencing, or describing a trend?
            </span>
          )}
        </div>
      )}
    </div>
  )
}