import { ArrowLeft, Check, RotateCcw, X } from 'lucide-react'
import { categoryDetails } from '../constants'
import type { AnswerRecord, Question } from '../types'

interface ReviewScreenProps {
  readonly questions: readonly Question[]
  readonly answers: readonly AnswerRecord[]
  readonly onBack: () => void
  readonly onReplay: () => void
}

export function ReviewScreen({ questions, answers, onBack, onReplay }: ReviewScreenProps) {
  const answerMap = new Map(answers.map((answer) => [answer.questionId, answer.selectedIndex]))

  return (
    <main className="review-screen" id="contenu-principal">
      <div className="review-heading">
        <button className="text-button" type="button" onClick={onBack}><ArrowLeft aria-hidden="true" /> Retour au résultat</button>
        <div>
          <p className="section-heading__eyebrow">Correction détaillée</p>
          <h1>Les {questions.length} réponses</h1>
          <p>Retrouvez votre choix, la bonne réponse et une explication pour chaque question.</p>
        </div>
      </div>

      <ol className="review-list">
        {questions.map((question, index) => {
          const selectedIndex = answerMap.get(question.id)!
          const isCorrect = selectedIndex === question.correctIndex
          const details = categoryDetails[question.category]
          const Icon = details.icon
          return (
            <li className={`review-card ${isCorrect ? 'review-card--correct' : 'review-card--incorrect'}`} key={question.id}>
              <div className="review-card__topline">
                <span className="review-card__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="review-card__category" style={{ '--category-accent': details.accent } as React.CSSProperties}>
                  <Icon aria-hidden="true" /> {details.label}
                </span>
                <span className="review-card__status">
                  {isCorrect ? <><Check aria-hidden="true" /> Bonne réponse</> : <><X aria-hidden="true" /> À revoir</>}
                </span>
              </div>
              <h2>{question.prompt}</h2>
              <div className="review-card__answers">
                <p><span>Votre réponse</span><strong>{question.choices[selectedIndex]}</strong></p>
                {!isCorrect ? <p><span>Bonne réponse</span><strong>{question.choices[question.correctIndex]}</strong></p> : null}
              </div>
              <p className="review-card__explanation"><strong>Pourquoi ?</strong> {question.explanation}</p>
            </li>
          )
        })}
      </ol>

      <div className="review-footer">
        <button className="primary-button" type="button" onClick={onReplay}><RotateCcw aria-hidden="true" /> Nouvelle partie</button>
      </div>
    </main>
  )
}
