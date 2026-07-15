import { ArrowRight, Check } from 'lucide-react'
import { categoryDetails } from '../constants'
import type { ChoiceIndex, Difficulty, Question } from '../types'

interface QuizScreenProps {
  readonly question: Question
  readonly questionIndex: number
  readonly totalQuestions: number
  readonly selectedIndex: ChoiceIndex | null
  readonly onSelect: (index: ChoiceIndex) => void
  readonly onValidate: () => void
  readonly difficulty: Difficulty
}

const choiceLetters = ['A', 'B', 'C', 'D'] as const

export function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedIndex,
  onSelect,
  onValidate,
  difficulty,
}: QuizScreenProps) {
  const category = categoryDetails[question.category]
  const CategoryIcon = category.icon
  const progress = ((questionIndex + 1) / totalQuestions) * 100
  const isLast = questionIndex === totalQuestions - 1

  return (
    <main className="quiz-screen" id="contenu-principal">
      <section className="progress-zone" aria-label="Progression du quiz">
        <div className="progress-zone__labels">
          <strong>Question {questionIndex + 1} sur {totalQuestions}</strong>
          <span>Niveau {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · {questionIndex} réponse{questionIndex > 1 ? 's' : ''} enregistrée{questionIndex > 1 ? 's' : ''}</span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={totalQuestions} aria-valuenow={questionIndex + 1}>
          <span className="progress-track__fill" style={{ width: `${progress}%` }} />
          <span className="progress-track__spark" style={{ left: `${progress}%` }} aria-hidden="true">★</span>
        </div>
      </section>

      <div className="question-shell">
        <div className="category-label" style={{ '--category-accent': category.accent } as React.CSSProperties}>
          <CategoryIcon aria-hidden="true" />
          <span>{category.label}</span>
        </div>

        <form onSubmit={(event) => { event.preventDefault(); onValidate() }}>
          <fieldset className="question-fieldset">
            <legend>{question.prompt}</legend>
            <p className="question-hint" id="question-hint">Choisissez une réponse, puis validez.</p>
            <div className="answers" aria-describedby="question-hint">
              {question.choices.map((choice, index) => {
                const typedIndex = index as ChoiceIndex
                const isSelected = selectedIndex === typedIndex
                return (
                  <label className={`answer${isSelected ? ' answer--selected' : ''}`} key={choice}>
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={index}
                      checked={isSelected}
                      onChange={() => onSelect(typedIndex)}
                    />
                    <span className="answer__letter">{choiceLetters[index]}</span>
                    <span className="answer__text">{choice}</span>
                    <span className="answer__check" aria-hidden="true"><Check /></span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          <button className="primary-button quiz-submit" type="submit" disabled={selectedIndex === null}>
            <span>{isLast ? 'Voir mon résultat' : 'Valider et continuer'}</span>
            <ArrowRight aria-hidden="true" />
          </button>
        </form>
      </div>
    </main>
  )
}
