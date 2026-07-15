import { useEffect, useMemo, useRef, useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { Doodles } from './components/Doodles'
import { HomeScreen } from './components/HomeScreen'
import { QuizScreen } from './components/QuizScreen'
import { ResultScreen } from './components/ResultScreen'
import { ReviewScreen } from './components/ReviewScreen'
import { questionBank } from './data/questions'
import { drawQuiz, scoreByCategory, scoreMessage, scoreQuiz } from './lib/quiz'
import type { AnswerRecord, ChoiceIndex, Difficulty, Question, Screen } from './types'

export function App() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
  const [screen, setScreen] = useState<Screen>('accueil')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<ChoiceIndex | null>(null)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const liveRegionRef = useRef<HTMLParagraphElement>(null)

  const score = useMemo(() => scoreQuiz(questions, answers), [questions, answers])
  const categoryScores = useMemo(() => scoreByCategory(questions, answers), [questions, answers])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = screen === 'accueil' ? 'Choisissez un niveau de difficulté' : screen === 'quiz'
        ? `Question ${questionIndex + 1} sur ${questions.length}`
        : screen === 'resultat' ? `Résultat : ${score} sur ${questions.length}` : 'Correction détaillée'
    }
  }, [screen, questionIndex, questions.length, score])

  function validateAnswer() {
    if (selectedIndex === null) return
    const answer: AnswerRecord = { questionId: questions[questionIndex].id, selectedIndex }
    setAnswers((current) => [...current, answer])
    setSelectedIndex(null)

    if (questionIndex === questions.length - 1) {
      setScreen('resultat')
      return
    }
    setQuestionIndex((current) => current + 1)
  }

  function replay() {
    if (!difficulty) return
    setQuestions(drawQuiz(questionBank, difficulty))
    setAnswers([])
    setQuestionIndex(0)
    setSelectedIndex(null)
    setScreen('quiz')
  }

  function startQuiz(selectedDifficulty: Difficulty) {
    setDifficulty(selectedDifficulty)
    setQuestions(drawQuiz(questionBank, selectedDifficulty))
    setAnswers([])
    setQuestionIndex(0)
    setSelectedIndex(null)
    setScreen('quiz')
  }

  function changeDifficulty() {
    setQuestions([])
    setAnswers([])
    setQuestionIndex(0)
    setSelectedIndex(null)
    setDifficulty(null)
    setScreen('accueil')
  }

  return (
    <div className={`app app--${screen}`}>
      <a className="skip-link" href="#contenu-principal">Aller au contenu</a>
      <Doodles celebration={screen === 'resultat'} />
      <div className="app-frame">
        <AppHeader />
        <p className="sr-only" aria-live="polite" aria-atomic="true" ref={liveRegionRef} />
        {screen === 'accueil' ? (
          <HomeScreen onChoose={startQuiz} />
        ) : screen === 'quiz' && difficulty ? (
          <QuizScreen
            question={questions[questionIndex]}
            questionIndex={questionIndex}
            totalQuestions={questions.length}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
            onValidate={validateAnswer}
            difficulty={difficulty}
          />
        ) : screen === 'resultat' && difficulty ? (
          <ResultScreen
            score={score}
            total={questions.length}
            message={scoreMessage(score)}
            categoryScores={categoryScores}
            onReplay={replay}
            onReview={() => setScreen('correction')}
            difficulty={difficulty}
            onChangeDifficulty={changeDifficulty}
          />
        ) : (
          <ReviewScreen questions={questions} answers={answers} onBack={() => setScreen('resultat')} onReplay={replay} />
        )}
      </div>
    </div>
  )
}
