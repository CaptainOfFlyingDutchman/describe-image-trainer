export type Mode = 'flashcards' | 'multiple-choice' | 'quick-recall'
export type Result = 'known' | 'missed'
export type StudyFilter = 'all' | 'missed' | 'new'

export type Saved = { known: number[]; missed: number[] }