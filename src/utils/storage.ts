import { STORE_KEY } from '../constants'
import type { Saved } from '../types'

export function readSaved(): Saved {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{"known":[],"missed":[]}') as Saved
  } catch {
    return { known: [], missed: [] }
  }
}