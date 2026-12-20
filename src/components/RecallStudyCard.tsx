import { ArrowRight, Check, CircleHelp, X } from 'lucide-react'
import type { Card } from '../cards'
import type { Mode, Result } from '../types'
import cardStyles from '../styles/StudyCard.module.css'
import styles from '../styles/RecallStudyCard.module.css'

type RecallStudyCardProps = {
  current: Card
  mode: Mode
  revealed: boolean
  showHint: boolean
  onReveal: () => void
  onRate: (result: Result) => void
  onToggleHint: () => void
}

export function RecallStudyCard({
  current,
  mode,
  revealed,
  showHint,
  onReveal,
  onRate,
  onToggleHint,
}: RecallStudyCardProps) {
  const showAnswer = revealed || mode === 'answer-mode'

  return (
    <div className={cardStyles.studyCard}>
      <div className={cardStyles.promptLabel}>
        {mode === 'quick-recall' ? 'RECALL THE PHRASE' : 'WHEN SHOULD YOU USE THIS?'}
      </div>
      <h3>{current.meaning}</h3>
      <div className={cardStyles.thinkDivider}>
        <span>YOUR TURN</span>
      </div>
      {showAnswer ? (
        <div className={styles.answerPanel}>
          <div className={styles.answerLabel}>
            <Check size={15} /> THE PHRASE
          </div>
          <h2>{current.term}</h2>
          <p>{current.example}</p>
        </div>
      ) : (
        <div className={styles.hiddenAnswer}>
          <span className={styles.answerDots}>•••</span>
          <p>
            {mode === 'quick-recall'
              ? 'Say the phrase out loud before revealing.'
              : 'Can you recall the phrase that fits this situation?'}
          </p>
          <button type="button" className={styles.revealButton} onClick={onReveal}>
            Reveal answer <ArrowRight size={16} />
          </button>
        </div>
      )}
      {showAnswer && (
        <div className={styles.rateActions}>
          <button type="button" className={styles.missedButton} onClick={() => onRate('missed')}>
            <X size={16} /> Need practice
          </button>
          <button type="button" className={styles.knownButton} onClick={() => onRate('known')}>
            <Check size={16} /> I knew it
          </button>
        </div>
      )}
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
    </div>
  )
}