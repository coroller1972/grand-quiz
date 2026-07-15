import { Brain, GraduationCap, School, Sparkles } from 'lucide-react'
import type { Difficulty } from '../types'

const levels: readonly {
  difficulty: Difficulty
  title: string
  subtitle: string
  description: string
  icon: typeof School
  className: string
}[] = [
  {
    difficulty: 'facile',
    title: 'Facile',
    subtitle: 'Niveau collège',
    description: 'Des fondamentaux accessibles pour apprendre en s’amusant.',
    icon: School,
    className: 'level-card--easy',
  },
  {
    difficulty: 'moyen',
    title: 'Moyen',
    subtitle: 'Niveau bac',
    description: 'Des connaissances solides et quelques raisonnements plus poussés.',
    icon: GraduationCap,
    className: 'level-card--medium',
  },
  {
    difficulty: 'difficile',
    title: 'Difficile',
    subtitle: 'Niveau expert',
    description: 'Le défi original, exigeant et conçu pour les plus aguerris.',
    icon: Brain,
    className: 'level-card--hard',
  },
]

export function HomeScreen({ onChoose }: { readonly onChoose: (difficulty: Difficulty) => void }) {
  return (
    <main className="home-screen" id="contenu-principal">
      <section className="home-intro" aria-labelledby="home-title">
        <span className="home-intro__icon" aria-hidden="true"><Sparkles /></span>
        <h1 id="home-title">Choisissez votre défi</h1>
        <p>20 questions, 6 univers et un niveau adapté à vos envies.</p>
      </section>

      <section className="level-grid" aria-label="Choix du niveau de difficulté">
        {levels.map(({ difficulty, title, subtitle, description, icon: Icon, className }) => (
          <button className={`level-card ${className}`} type="button" key={difficulty} onClick={() => onChoose(difficulty)}>
            <span className="level-card__icon" aria-hidden="true"><Icon /></span>
            <span className="level-card__content">
              <strong>{title}</strong>
              <span className="level-card__subtitle">{subtitle}</span>
              <span className="level-card__description">{description}</span>
            </span>
            <span className="level-card__action">Commencer <span aria-hidden="true">→</span></span>
          </button>
        ))}
      </section>
    </main>
  )
}
