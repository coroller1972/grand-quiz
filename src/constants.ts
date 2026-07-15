import { Atom, BookOpen, BrainCircuit, Calculator, Landmark, Puzzle, type LucideIcon } from 'lucide-react'
import type { Category } from './types'

export interface CategoryDetails {
  readonly label: string
  readonly shortLabel: string
  readonly icon: LucideIcon
  readonly accent: string
}

export const categoryDetails: Record<Category, CategoryDetails> = {
  'culture-generale': { label: 'Culture générale', shortLabel: 'Culture', icon: Landmark, accent: '#4667eb' },
  francais: { label: 'Français', shortLabel: 'Français', icon: BookOpen, accent: '#ff6f61' },
  mathematiques: { label: 'Mathématiques', shortLabel: 'Maths', icon: Calculator, accent: '#7358d8' },
  physique: { label: 'Physique', shortLabel: 'Physique', icon: Atom, accent: '#eea500' },
  'suites-logiques': { label: 'Suites logiques', shortLabel: 'Suites', icon: BrainCircuit, accent: '#159f87' },
  logique: { label: 'Logique', shortLabel: 'Logique', icon: Puzzle, accent: '#d45b9f' },
}
