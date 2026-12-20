import { useEffect, useMemo, useState } from 'react'
import { cards, type Card } from './cards'
import { STORE_KEY } from './constants'
import { applyTheme, getStoredTheme, persistTheme, type Theme } from './theme'
import type { Mode, Result, Saved, StudyFilter } from './types'
import { shuffle } from './utils/shuffle'
import { readSaved } from './utils/storage'
import styles from './styles/AppLayout.module.css'
import { BottomNote } from './components/BottomNote'
import { EmptyState } from './components/EmptyState'
import { Footer } from './components/Footer'
import { IntroSection } from './components/IntroSection'
import { Sidebar } from './components/Sidebar'
import { StudyArea } from './components/StudyArea'
import { Topbar } from './components/Topbar'

export default function App() {
  const [mode, setMode] = useState<Mode>('flashcards')
  const [category, setCategory] = useState('All categories')
  const [deck, setDeck] = useState<Card[]>(cards)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [saved, setSaved] = useState<Saved>(readSaved)
  const [choice, setChoice] = useState<string | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [filter, setFilter] = useState<StudyFilter>('all')
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme())

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(saved))
  }, [saved])

  useEffect(() => {
    applyTheme(theme)
    persistTheme(theme)
  }, [theme])

  const filtered = useMemo(() => {
    let result = category === 'All categories' ? cards : cards.filter(c => c.category === category)
    if (filter === 'missed') result = result.filter(c => saved.missed.includes(c.id))
    if (filter === 'new') result = result.filter(c => !saved.known.includes(c.id) && !saved.missed.includes(c.id))
    return result
  }, [category, filter, saved])

  const current = deck[index]
  const progress = Math.round((saved.known.length / cards.length) * 100)

  const options = useMemo(() => {
    if (!current) return []
    const wrong = shuffle(
      cards.filter(c => c.id !== current.id && c.category !== current.category).length >= 3
        ? cards.filter(c => c.id !== current.id && c.category !== current.category)
        : cards.filter(c => c.id !== current.id),
    ).slice(0, 3)
    return shuffle([current, ...wrong])
  }, [current])

  function resetCardUi(forMode: Mode = mode) {
    setRevealed(forMode === 'answer-mode')
    setChoice(null)
    setShowHint(false)
  }

  function reshuffleSession(nextMode = mode, nextFilter = filter) {
    const base = category === 'All categories' ? cards : cards.filter(c => c.category === category)
    const chosen =
      nextFilter === 'missed'
        ? base.filter(c => saved.missed.includes(c.id))
        : nextFilter === 'new'
          ? base.filter(c => !saved.known.includes(c.id) && !saved.missed.includes(c.id))
          : base
    setDeck(shuffle(chosen))
    setIndex(0)
    setMode(nextMode)
    setFilter(nextFilter)
    resetCardUi(nextMode)
  }

  function start(nextMode = mode, nextFilter = filter) {
    if (nextMode === mode && nextFilter === filter) return
    reshuffleSession(nextMode, nextFilter)
  }

  function next() {
    if (index + 1 < deck.length) setIndex(index + 1)
    else {
      setDeck(shuffle(deck))
      setIndex(0)
    }
    resetCardUi()
  }

  function rate(result: Result) {
    if (!current) return
    setSaved(prev => ({
      known:
        result === 'known' ? [...new Set([...prev.known, current.id])] : prev.known.filter(id => id !== current.id),
      missed:
        result === 'missed' ? [...new Set([...prev.missed, current.id])] : prev.missed.filter(id => id !== current.id),
    }))
    next()
  }

  function answer(c: Card) {
    if (choice) return
    setChoice(String(c.id))
    const correct = c.id === current.id
    setSaved(prev => ({
      known: correct ? [...new Set([...prev.known, current.id])] : prev.known.filter(id => id !== current.id),
      missed: correct ? prev.missed.filter(id => id !== current.id) : [...new Set([...prev.missed, current.id])],
    }))
  }

  function handleCategoryChange(nextCategory: string) {
    const base = nextCategory === 'All categories' ? cards : cards.filter(c => c.category === nextCategory)
    setCategory(nextCategory)
    setDeck(shuffle(base))
    setIndex(0)
    resetCardUi()
    setFilter('all')
  }

  function previous() {
    setIndex(i => (i - 1 + deck.length) % deck.length)
    setRevealed(mode === 'answer-mode')
    setChoice(null)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLSelectElement) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        next()
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        previous()
      }
      if (e.key === ' ' && mode === 'flashcards') {
        e.preventDefault()
        setRevealed(v => !v)
      }
      if (e.key.toLowerCase() === 'h') setShowHint(v => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, index, deck])

  const inCategory = (c: Card) => category === 'All categories' || c.category === category
  const allPhrasesCount = category === 'All categories' ? cards.length : cards.filter(c => c.category === category).length
  const notReviewedCount =
    filtered.length && filter === 'new'
      ? filtered.length
      : cards.filter(c => !saved.known.includes(c.id) && !saved.missed.includes(c.id) && inCategory(c)).length
  const missedReviewCount = cards.filter(c => saved.missed.includes(c.id) && inCategory(c)).length

  if (!current) {
    return <EmptyState onShowAll={() => reshuffleSession(mode, 'all')} />
  }

  return (
    <div className={styles.appShell}>
      <Topbar
        knownCount={saved.known.length}
        totalCards={cards.length}
        progress={progress}
        theme={theme}
        onToggleTheme={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
      />
      <main className={styles.main}>
        <IntroSection totalCards={cards.length} knownCount={saved.known.length} missedCount={saved.missed.length} />
        <section className={styles.workspace}>
          <Sidebar
            mode={mode}
            category={category}
            filter={filter}
            progress={progress}
            allPhrasesCount={allPhrasesCount}
            notReviewedCount={notReviewedCount}
            missedReviewCount={missedReviewCount}
            onStartMode={m => start(m, filter)}
            onStartFilter={f => start(mode, f)}
            onCategoryChange={handleCategoryChange}
          />
          <StudyArea
            mode={mode}
            category={category}
            current={current}
            deck={deck}
            index={index}
            options={options}
            choice={choice}
            revealed={revealed}
            showHint={showHint}
            onShuffle={() => reshuffleSession(mode, filter)}
            onAnswer={answer}
            onNext={next}
            onPrevious={previous}
            onReveal={() => setRevealed(true)}
            onRate={rate}
            onToggleHint={() => setShowHint(v => !v)}
          />
        </section>
        <BottomNote onResetProgress={() => setSaved({ known: [], missed: [] })} />
      </main>
      <Footer />
    </div>
  )
}