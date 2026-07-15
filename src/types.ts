export const categories = [
  'culture-generale',
  'francais',
  'mathematiques',
  'physique',
  'suites-logiques',
  'logique',
] as const

export type Category = (typeof categories)[number]
export type ChoiceIndex = 0 | 1 | 2 | 3
export const difficulties = ['facile', 'moyen', 'difficile'] as const
export type Difficulty = (typeof difficulties)[number]

export interface Question {
  readonly id: string
  readonly category: Category
  readonly difficulty: Difficulty
  readonly prompt: string
  readonly choices: readonly [string, string, string, string]
  readonly correctIndex: ChoiceIndex
  readonly explanation: string
}

export interface AnswerRecord {
  readonly questionId: string
  readonly selectedIndex: ChoiceIndex
}

export type Screen = 'accueil' | 'quiz' | 'resultat' | 'correction'

export interface CategoryScore {
  readonly category: Category
  readonly correct: number
  readonly total: number
}
