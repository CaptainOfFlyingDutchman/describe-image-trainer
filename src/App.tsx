import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, CircleHelp, Moon, RotateCcw, Shuffle, Sparkles, Sun, X } from 'lucide-react'
import { cards, type Card } from './cards'
import { applyTheme, getStoredTheme, persistTheme, type Theme } from './theme'
import styles from './styles/App.module.css'

type Mode = 'flashcards' | 'multiple-choice' | 'quick-recall'
type Result = 'known' | 'missed'
const STORE_KEY = 'describe-image-trainer-v1'
const categories = ['All categories', ...Array.from(new Set(cards.map(c => c.category)))]

type Saved = { known: number[]; missed: number[] }
function readSaved(): Saved {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{"known":[],"missed":[]}') as Saved }
  catch { return { known: [], missed: [] } }
}
function shuffle<T,>(items: T[]) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export default function App() {
  const [mode, setMode] = useState<Mode>('flashcards')
  const [category, setCategory] = useState('All categories')
  const [deck, setDeck] = useState<Card[]>(cards)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [saved, setSaved] = useState<Saved>(readSaved)
  const [choice, setChoice] = useState<string | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [filter, setFilter] = useState<'all' | 'missed' | 'new'>('all')
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme())

  useEffect(() => { localStorage.setItem(STORE_KEY, JSON.stringify(saved)) }, [saved])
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
    const wrong = shuffle(cards.filter(c => c.id !== current.id && c.category !== current.category).length >= 3
      ? cards.filter(c => c.id !== current.id && c.category !== current.category)
      : cards.filter(c => c.id !== current.id)).slice(0, 3)
    return shuffle([current, ...wrong])
  }, [current])

  function reshuffleSession(nextMode = mode, nextFilter = filter) {
    const base = category === 'All categories' ? cards : cards.filter(c => c.category === category)
    const chosen = nextFilter === 'missed' ? base.filter(c => saved.missed.includes(c.id))
      : nextFilter === 'new' ? base.filter(c => !saved.known.includes(c.id) && !saved.missed.includes(c.id)) : base
    setDeck(shuffle(chosen)); setIndex(0); setRevealed(false); setChoice(null); setShowHint(false)
    setMode(nextMode); setFilter(nextFilter)
  }
  function start(nextMode = mode, nextFilter = filter) {
    if (nextMode === mode && nextFilter === filter) return
    reshuffleSession(nextMode, nextFilter)
  }
  function next() {
    if (index + 1 < deck.length) setIndex(index + 1)
    else { setDeck(shuffle(deck)); setIndex(0) }
    setRevealed(false); setChoice(null); setShowHint(false)
  }
  function rate(result: Result) {
    if (!current) return
    setSaved(prev => ({
      known: result === 'known' ? [...new Set([...prev.known, current.id])] : prev.known.filter(id => id !== current.id),
      missed: result === 'missed' ? [...new Set([...prev.missed, current.id])] : prev.missed.filter(id => id !== current.id)
    }))
    next()
  }
  function answer(c: Card) {
    if (choice) return
    setChoice(String(c.id))
    const correct = c.id === current.id
    setSaved(prev => ({
      known: correct ? [...new Set([...prev.known, current.id])] : prev.known.filter(id => id !== current.id),
      missed: correct ? prev.missed.filter(id => id !== current.id) : [...new Set([...prev.missed, current.id])]
    }))
  }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLSelectElement) return
      if (e.key === 'ArrowRight' && mode !== 'multiple-choice') next()
      if (e.key === ' ' && mode === 'flashcards') { e.preventDefault(); setRevealed(v => !v) }
      if (e.key.toLowerCase() === 'h') setShowHint(v => !v)
    }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [mode, index, deck])

  const categoryIcon: Record<string, string> = { Addition: '+', Emphasis: '!', Sequence: '→', Condition: '?', Contrast: '↔', Paraphrasing: 'Aa', Extremes: '↕', 'Upward trend': '↗', 'Downward trend': '↘', Variation: '∿', 'No change': '＝', Conclusion: '✓' }
  if (!current) return (
    <main className={styles.empty}>
      <Sparkles size={28}/>
      <h1>No cards in this set</h1>
      <p>Try another category or review filter.</p>
      <button type="button" onClick={() => reshuffleSession(mode, 'all')}>Show all cards</button>
    </main>
  )

  return (
    <div className={styles.appShell}>
      <header className={styles.topbar}>
        <a className={styles.brand} href="#">
          <span className={styles.brandMark}>DI</span>
          <span>Describe Image <small>LANGUAGE TRAINER</small></span>
        </a>
        <div className={styles.topbarActions}>
          <div className={styles.topProgress}>
            <div className={styles.progressCopy}>
              <span>Mastery</span>
              <b>{saved.known.length} / {cards.length}</b>
            </div>
            <div className={styles.progressTrack}>
              <div style={{ width: `${progress}%` }}/>
            </div>
          </div>
          <button
            type="button"
            className={styles.themeToggle}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}
          </button>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.intro}>
          <div>
            <div className={styles.eyebrow}><Sparkles size={14}/> YOUR PERSONAL PRACTICE SPACE</div>
            <h1>Say it with <em>confidence.</em></h1>
            <p>Learn the right linker or phrase for every moment in a Describe Image response.</p>
          </div>
          <div className={styles.stats}>
            <div><strong>{cards.length}</strong><span>phrases</span></div>
            <div><strong>{saved.known.length}</strong><span>mastered</span></div>
            <div><strong>{saved.missed.length}</strong><span>to revisit</span></div>
          </div>
        </section>

        <section className={styles.workspace}>
          <aside className={styles.sidebar}>
            <div className={styles.sectionLabel}>PRACTICE MODE</div>
            <button type="button" className={`${styles.modeButton} ${mode === 'flashcards' ? styles.active : ''}`} onClick={() => start('flashcards')}><span className={styles.modeIcon}>▤</span><span><b>Flashcards</b><small>Recall the phrase</small></span></button>
            <button type="button" className={`${styles.modeButton} ${mode === 'multiple-choice' ? styles.active : ''}`} onClick={() => start('multiple-choice')}><span className={styles.modeIcon}>◉</span><span><b>Multiple choice</b><small>Choose the right phrase</small></span></button>
            <button type="button" className={`${styles.modeButton} ${mode === 'quick-recall' ? styles.active : ''}`} onClick={() => start('quick-recall')}><span className={styles.modeIcon}>✎</span><span><b>Quick recall</b><small>Think, then reveal</small></span></button>
            <div className={styles.sideDivider}/>
            <div className={styles.sectionLabel}>YOUR STUDY SET</div>
            <label className={styles.selectLabel}>Category <ChevronDown size={14}/></label>
            <select value={category} onChange={e => { const nextCategory = e.target.value; const base = nextCategory === 'All categories' ? cards : cards.filter(c => c.category === nextCategory); setCategory(nextCategory); setDeck(shuffle(base)); setIndex(0); setRevealed(false); setChoice(null); setShowHint(false); setFilter('all') }}>{categories.map(c => <option key={c}>{c}</option>)}</select>
            <div className={styles.filterList}>
              <button type="button" className={filter === 'all' ? styles.selected : ''} onClick={() => start(mode, 'all')}>All phrases <span>{category === 'All categories' ? cards.length : cards.filter(c => c.category === category).length}</span></button>
              <button type="button" className={filter === 'new' ? styles.selected : ''} onClick={() => start(mode, 'new')}>Not reviewed <span>{filtered.length && filter === 'new' ? filtered.length : cards.filter(c => !saved.known.includes(c.id) && !saved.missed.includes(c.id) && (category === 'All categories' || c.category === category)).length}</span></button>
              <button type="button" className={filter === 'missed' ? styles.selected : ''} onClick={() => start(mode, 'missed')}>Review missed <span>{cards.filter(c => saved.missed.includes(c.id) && (category === 'All categories' || c.category === category)).length}</span></button>
            </div>
            <div className={styles.sideDivider}/>
            <div className={styles.miniMastery}>
              <div className={styles.masteryRing} style={{'--progress': `${progress}%`} as CSSProperties}><span>{progress}%</span></div>
              <div><b>Your mastery</b><small>Keep showing up. It adds up.</small></div>
            </div>
          </aside>

          <section className={styles.studyArea}>
            <div className={styles.studyHeading}>
              <div>
                <div className={styles.eyebrow}>CURRENT SESSION <span className={styles.dot}/> {category.toUpperCase()}</div>
                <h2>{mode === 'flashcards' ? 'Build your recall' : mode === 'multiple-choice' ? 'Pick the best fit' : 'Think before you reveal'}</h2>
              </div>
              <button type="button" className={styles.iconButton} title="Shuffle cards" onClick={() => reshuffleSession(mode, filter)}><Shuffle size={17}/></button>
            </div>
            <div className={styles.cardMeta}>
              <span className={styles.categoryPill}>{categoryIcon[current.category] || '•'} {current.category}</span>
              <span>Card {index + 1} <i>/</i> {deck.length}</span>
            </div>

            {mode === 'multiple-choice' ? (
              <div className={styles.studyCard}>
                <div className={styles.promptLabel}>WHEN SHOULD YOU USE THIS?</div>
                <h3>{current.meaning}</h3>
                <div className={styles.thinkDivider}><span>YOUR TURN</span></div>
                <div className={styles.mcTurnArea}>
                  <p className={styles.mcTurnPrompt}>Choose the phrase that best matches this situation.</p>
                  <div className={styles.choices}>
                    {options.map((c, i) => (
                      <button
                        key={c.id}
                        type="button"
                        disabled={!!choice}
                        onClick={() => answer(c)}
                        className={`${styles.choice} ${choice === String(c.id) ? (c.id === current.id ? styles.correct : styles.wrong) : choice && c.id === current.id ? styles.correct : ''}`}
                      >
                        <span>{String.fromCharCode(65 + i)}</span>
                        {c.term}
                        {choice && c.id === current.id && <Check size={17}/>}
                      </button>
                    ))}
                  </div>
                  {choice && (
                    <div className={`${styles.feedback} ${choice === String(current.id) ? styles.good : styles.bad}`}>
                      <b>{choice === String(current.id) ? 'Exactly right!' : `The best answer is “${current.term}”.`}</b>
                      <p>{current.meaning}</p>
                      <em>{current.example}</em>
                      <button type="button" onClick={next}>Next question <ArrowRight size={15}/></button>
                    </div>
                  )}
                </div>
                {!choice && (
                  <div className={styles.cardFoot}>
                    <button type="button" onClick={() => setShowHint(v => !v)}><CircleHelp size={15}/> {showHint ? 'Hide hint' : 'Need a hint?'}</button>
                    {showHint && <span className={styles.hintText}>Think about the purpose: are you adding, contrasting, sequencing, or describing a trend?</span>}
                  </div>
                )}
              </div>
            ) : (
              <div className={styles.studyCard}>
                <div className={styles.promptLabel}>{mode === 'flashcards' ? 'WHEN SHOULD YOU USE THIS?' : 'RECALL THE PHRASE'}</div>
                <h3>{current.meaning}</h3>
                <div className={styles.thinkDivider}><span>YOUR TURN</span></div>
                {revealed ? (
                  <div className={styles.answerPanel}>
                    <div className={styles.answerLabel}><Check size={15}/> THE PHRASE</div>
                    <h2>{current.term}</h2>
                    <p>{current.example}</p>
                  </div>
                ) : (
                  <div className={styles.hiddenAnswer}>
                    <span className={styles.answerDots}>•••</span>
                    <p>{mode === 'quick-recall' ? 'Say the phrase out loud before revealing.' : 'Can you recall the phrase that fits this situation?'}</p>
                    <button type="button" className={styles.revealButton} onClick={() => setRevealed(true)}>Reveal answer <ArrowRight size={16}/></button>
                  </div>
                )}
                {revealed && (
                  <div className={styles.rateActions}>
                    <button type="button" className={styles.missedButton} onClick={() => rate('missed')}><X size={16}/> Need practice</button>
                    <button type="button" className={styles.knownButton} onClick={() => rate('known')}><Check size={16}/> I knew it</button>
                  </div>
                )}
                <div className={styles.cardFoot}>
                  <button type="button" onClick={() => setShowHint(v => !v)}><CircleHelp size={15}/> {showHint ? 'Hide hint' : 'Need a hint?'}</button>
                  {showHint && <span className={styles.hintText}>Think about the purpose: are you adding, contrasting, sequencing, or describing a trend?</span>}
                </div>
              </div>
            )}

            <div className={styles.navigation}>
              <button type="button" className={styles.navButton} onClick={() => { setIndex(i => (i - 1 + deck.length) % deck.length); setRevealed(false); setChoice(null) }}><ArrowLeft size={16}/> Previous</button>
              <div className={styles.dots}>
                {deck.slice(Math.max(0, index - 3), Math.min(deck.length, index + 4)).map(c => (
                  <span key={c.id} className={c.id === current.id ? styles.active : ''}/>
                ))}
              </div>
              <button type="button" className={`${styles.navButton} ${styles.primary}`} onClick={next}>Next <ArrowRight size={16}/></button>
            </div>
            <div className={styles.keyboardHint}>
              <kbd>SPACE</kbd> reveal answer <kbd>←</kbd><kbd>→</kbd> navigate <kbd>H</kbd> hint
            </div>
          </section>
        </section>
        <section className={styles.bottomNote}>
          <div className={styles.noteIcon}><Sparkles size={18}/></div>
          <div>
            <b>Small tip: learn the purpose, not just the word.</b>
            <p>When you know what you want to communicate, the right phrase becomes much easier to recall.</p>
          </div>
          <button type="button" onClick={() => setSaved({ known: [], missed: [] })}><RotateCcw size={14}/> Reset progress</button>
        </section>
      </main>
      <footer className={styles.footer}>DESCRIBE IMAGE TRAINER <span>•</span> YOUR PROGRESS IS SAVED LOCALLY IN THIS BROWSER</footer>
    </div>
  )
}