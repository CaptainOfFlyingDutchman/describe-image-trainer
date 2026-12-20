import { cards } from './cards'

export const STORE_KEY = 'describe-image-trainer-v1'
export const categories = ['All categories', ...Array.from(new Set(cards.map(c => c.category)))]