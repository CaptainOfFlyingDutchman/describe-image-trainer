import { Shuffle } from 'lucide-react'
import type { Card } from '../cards'
import { categoryIcon } from '../categoryIcons'
import type { Mode } from '../types'
import styles from '../styles/StudyArea.module.css'
import { CardNavigation } from './CardNavigation'
import { MultipleChoiceCard } from './MultipleChoiceCard'
import { RecallStudyCard } from './RecallStudyCard'

type StudyAreaProps = {
  mode: Mode
  category: string
  current: Card
  deck: Card[]
  index: number
  options: Card[]
  choice: string | null
  revealed: boolean
  showHint: boolean
  onShuffle: () => void
  onAnswer: (card: Card) => void
  onNext: () => void
  onPrevious: () => void
  onReveal: () => void
  onRate: (result: 'known' | 'missed') => void
  onToggleHint: () => void
}

const modeHeading: Record<Mode, string> = {
  flashcards: 'Build your recall',
  'answer-mode': 'Review with answers visible',
  'multiple-choice': 'Pick the best fit',
  'quick-recall': 'Think before you reveal',
}

export function StudyArea({
  mode,
  category,
  current,
  deck,
  index,
  options,
  choice,
  revealed,
  showHint,
  onShuffle,
  onAnswer,
  onNext,
  onPrevious,
  onReveal,
  onRate,
  onToggleHint,
}: StudyAreaProps) {
  return (
    <section className={styles.studyArea}>
      <div className={styles.studyHeading}>
        <div>
          <div className={styles.eyebrow}>
            CURRENT SESSION <span className={styles.dot} /> {category.toUpperCase()}
          </div>
          <h2>{modeHeading[mode]}</h2>
        </div>
        <button type="button" className={styles.iconButton} title="Shuffle cards" onClick={onShuffle}>
          <Shuffle size={17} />
        </button>
      </div>
      <div className={styles.cardMeta}>
        <span className={styles.categoryPill}>
          {categoryIcon[current.category] || '•'} {current.category}
        </span>
        <span>
          Card {index + 1} <i>/</i> {deck.length}
        </span>
      </div>

      {mode === 'multiple-choice' ? (
        <MultipleChoiceCard
          current={current}
          options={options}
          choice={choice}
          showHint={showHint}
          onAnswer={onAnswer}
          onNext={onNext}
          onToggleHint={onToggleHint}
        />
      ) : (
        <RecallStudyCard
          current={current}
          mode={mode}
          revealed={revealed}
          showHint={showHint}
          onReveal={onReveal}
          onRate={onRate}
          onToggleHint={onToggleHint}
        />
      )}

      <CardNavigation deck={deck} index={index} currentId={current.id} onPrevious={onPrevious} onNext={onNext} />
    </section>
  )
}