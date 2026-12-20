import { ChevronDown } from 'lucide-react'
import { categories } from '../constants'
import type { Mode, StudyFilter } from '../types'
import styles from '../styles/Sidebar.module.css'
import type { CSSProperties } from 'react'

type SidebarProps = {
  mode: Mode
  category: string
  filter: StudyFilter
  progress: number
  allPhrasesCount: number
  notReviewedCount: number
  missedReviewCount: number
  onStartMode: (mode: Mode) => void
  onStartFilter: (filter: StudyFilter) => void
  onCategoryChange: (category: string) => void
}

export function Sidebar({
  mode,
  category,
  filter,
  progress,
  allPhrasesCount,
  notReviewedCount,
  missedReviewCount,
  onStartMode,
  onStartFilter,
  onCategoryChange,
}: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.practiceBlock}>
        <div className={styles.sectionLabel}>PRACTICE MODE</div>
        <button
          type="button"
          className={`${styles.modeButton} ${mode === 'flashcards' ? styles.active : ''}`}
          onClick={() => onStartMode('flashcards')}
        >
          <span className={styles.modeIcon}>▤</span>
          <span>
            <b>Flashcards</b>
            <small>Recall the phrase</small>
          </span>
        </button>
        <button
          type="button"
          className={`${styles.modeButton} ${mode === 'answer-mode' ? styles.active : ''}`}
          onClick={() => onStartMode('answer-mode')}
        >
          <span className={styles.modeIcon}>▥</span>
          <span>
            <b>Study answers</b>
            <small>Phrases revealed</small>
          </span>
        </button>
        <button
          type="button"
          className={`${styles.modeButton} ${mode === 'multiple-choice' ? styles.active : ''}`}
          onClick={() => onStartMode('multiple-choice')}
        >
          <span className={styles.modeIcon}>◉</span>
          <span>
            <b>Multiple choice</b>
            <small>Choose the right phrase</small>
          </span>
        </button>
        <button
          type="button"
          className={`${styles.modeButton} ${mode === 'quick-recall' ? styles.active : ''}`}
          onClick={() => onStartMode('quick-recall')}
        >
          <span className={styles.modeIcon}>✎</span>
          <span>
            <b>Quick recall</b>
            <small>Think, then reveal</small>
          </span>
        </button>
      </div>
      <div className={styles.sideDivider} />
      <div className={styles.studyBlock}>
        <div className={styles.sectionLabel}>YOUR STUDY SET</div>
        <label className={styles.selectLabel}>
          Category <ChevronDown size={14} />
        </label>
        <select value={category} onChange={e => onCategoryChange(e.target.value)}>
          {categories.map(c => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <div className={styles.filterList}>
          <button type="button" className={filter === 'all' ? styles.selected : ''} onClick={() => onStartFilter('all')}>
            All phrases <span>{allPhrasesCount}</span>
          </button>
          <button type="button" className={filter === 'new' ? styles.selected : ''} onClick={() => onStartFilter('new')}>
            Not reviewed <span>{notReviewedCount}</span>
          </button>
          <button
            type="button"
            className={filter === 'missed' ? styles.selected : ''}
            onClick={() => onStartFilter('missed')}
          >
            Review missed <span>{missedReviewCount}</span>
          </button>
        </div>
      </div>
      <div className={styles.sideDivider} />
      <div className={styles.miniMastery}>
        <div className={styles.masteryRing} style={{ '--progress': `${progress}%` } as CSSProperties}>
          <span>{progress}%</span>
        </div>
        <div>
          <b>Your mastery</b>
          <small>Keep showing up. It adds up.</small>
        </div>
      </div>
    </aside>
  )
}