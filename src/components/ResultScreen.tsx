import { RotateCcw, Search } from 'lucide-react'
import { categoryDetails } from '../constants'
import type { CategoryScore, Difficulty } from '../types'

interface ResultScreenProps {
  readonly score: number
  readonly total: number
  readonly message: string
  readonly categoryScores: readonly CategoryScore[]
  readonly onReplay: () => void
  readonly onReview: () => void
  readonly difficulty: Difficulty
  readonly onChangeDifficulty: () => void
}

export function ResultScreen({ score, total, message, categoryScores, onReplay, onReview, difficulty, onChangeDifficulty }: ResultScreenProps) {
  const percentage = Math.round((score / total) * 100)

  return (
    <main className="result-screen" id="contenu-principal">
      <section className="result-hero" aria-labelledby="result-title">
        <div className="result-burst" aria-hidden="true"><span>★</span></div>
        <div>
          <h1 id="result-title">Bravo !</h1>
          <p className="result-score"><strong>{score}</strong><span>/ {total}</span></p>
          <p className="result-message">{message}</p>
          <p className="result-percent">Niveau {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · {percentage}% de bonnes réponses</p>
        </div>
      </section>

      <section className="category-results" aria-labelledby="category-title">
        <div className="section-heading">
          <div>
            <p className="section-heading__eyebrow">Votre parcours</p>
            <h2 id="category-title">Résultat par univers</h2>
          </div>
          <span>Chaque univers compte 3 ou 4 questions</span>
        </div>
        <div className="category-results__list">
          {categoryScores.map(({ category, correct, total: categoryTotal }) => {
            const details = categoryDetails[category]
            const Icon = details.icon
            const categoryPercentage = (correct / categoryTotal) * 100
            return (
              <div className="category-result" key={category}>
                <span className="category-result__icon" style={{ '--category-accent': details.accent } as React.CSSProperties}>
                  <Icon aria-hidden="true" />
                </span>
                <span className="category-result__name">{details.label}</span>
                <span className="category-result__track" aria-hidden="true">
                  <span style={{ width: `${categoryPercentage}%`, backgroundColor: details.accent }} />
                </span>
                <strong>{correct}/{categoryTotal}</strong>
              </div>
            )
          })}
        </div>
      </section>

      <div className="result-actions">
        <button className="primary-button" type="button" onClick={onReplay}>
          <RotateCcw aria-hidden="true" /> Rejouer
        </button>
        <button className="secondary-button" type="button" onClick={onReview}>
          <Search aria-hidden="true" /> Revoir les réponses
        </button>
      </div>
      <button className="text-button result-change-level" type="button" onClick={onChangeDifficulty}>Changer de niveau</button>
    </main>
  )
}
