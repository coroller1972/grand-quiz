import { categories, type AnswerRecord, type Category, type CategoryScore, type Difficulty, type Question } from '../types'

export type RandomSource = () => number

export function shuffle<T>(items: readonly T[], random: RandomSource = Math.random): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

export function drawQuiz(
  bank: readonly Question[],
  difficulty: Difficulty,
  totalQuestions = 20,
  random: RandomSource = Math.random,
): Question[] {
  const minimumPerCategory = Math.floor(totalQuestions / categories.length)
  const extraQuestionCount = totalQuestions % categories.length
  const categoriesWithExtraQuestion = new Set(shuffle(categories, random).slice(0, extraQuestionCount))

  const selected = categories.flatMap((category) => {
    const available = bank.filter((question) => question.category === category && question.difficulty === difficulty)
    const questionCount = minimumPerCategory + (categoriesWithExtraQuestion.has(category) ? 1 : 0)
    if (available.length < questionCount) {
      throw new Error(`Pas assez de questions pour la catégorie ${category}.`)
    }
    return shuffle(available, random).slice(0, questionCount)
  })
  return shuffle(selected, random)
}

export function scoreQuiz(questions: readonly Question[], answers: readonly AnswerRecord[]): number {
  const answerMap = new Map(answers.map((answer) => [answer.questionId, answer.selectedIndex]))
  return questions.reduce(
    (score, question) => score + (answerMap.get(question.id) === question.correctIndex ? 1 : 0),
    0,
  )
}

export function scoreByCategory(
  questions: readonly Question[],
  answers: readonly AnswerRecord[],
): CategoryScore[] {
  const answerMap = new Map(answers.map((answer) => [answer.questionId, answer.selectedIndex]))
  return categories.map((category: Category) => {
    const categoryQuestions = questions.filter((question) => question.category === category)
    const correct = categoryQuestions.reduce(
      (total, question) => total + (answerMap.get(question.id) === question.correctIndex ? 1 : 0),
      0,
    )
    return { category, correct, total: categoryQuestions.length }
  })
}

export function scoreMessage(score: number): string {
  if (score >= 19) return 'Impressionnant !'
  if (score >= 16) return 'Excellent score !'
  if (score >= 12) return 'Très bien joué !'
  if (score >= 8) return 'Belle tentative !'
  return 'Chaque question fait progresser !'
}
