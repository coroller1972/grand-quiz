import { describe, expect, it } from 'vitest'
import { questionBank } from '../data/questions'
import { categories, difficulties, type AnswerRecord } from '../types'
import { drawQuiz, scoreByCategory, scoreMessage, scoreQuiz } from './quiz'

function seededRandom(seed = 42) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

describe('drawQuiz', () => {
  it('tire 20 questions uniques avec trois ou quatre questions par catégorie', () => {
    const quiz = drawQuiz(questionBank, 'difficile', 20, seededRandom())

    expect(quiz).toHaveLength(20)
    expect(new Set(quiz.map((question) => question.id))).toHaveLength(20)
    const categoryCounts = categories.map(
      (category) => quiz.filter((question) => question.category === category).length,
    )
    expect(categoryCounts.filter((count) => count === 4)).toHaveLength(2)
    for (const category of categories) {
      expect(quiz.filter((question) => question.category === category).length).toBeGreaterThanOrEqual(3)
    }
    expect(quiz.every((question) => questionBank.includes(question))).toBe(true)
    expect(quiz.every((question) => question.difficulty === 'difficile')).toBe(true)
  })

  it('dispose de dix questions par catégorie pour chaque difficulté', () => {
    for (const difficulty of difficulties) {
      for (const category of categories) {
        expect(questionBank.filter((question) => question.difficulty === difficulty && question.category === category)).toHaveLength(10)
      }
    }
    expect(questionBank).toHaveLength(180)
  })

  it('refuse une banque insuffisante', () => {
    expect(() => drawQuiz(questionBank.slice(0, 5), 'difficile', 20, seededRandom())).toThrow(/Pas assez/)
  })
})

describe('scores', () => {
  const quiz = drawQuiz(questionBank, 'difficile', 20, seededRandom(7))

  it('calcule un score parfait', () => {
    const answers: AnswerRecord[] = quiz.map((question) => ({
      questionId: question.id,
      selectedIndex: question.correctIndex,
    }))
    expect(scoreQuiz(quiz, answers)).toBe(20)
    expect(scoreByCategory(quiz, answers).every((result) => result.correct === result.total)).toBe(true)
  })

  it('calcule un score nul', () => {
    const answers: AnswerRecord[] = quiz.map((question) => ({
      questionId: question.id,
      selectedIndex: ((question.correctIndex + 1) % 4) as 0 | 1 | 2 | 3,
    }))
    expect(scoreQuiz(quiz, answers)).toBe(0)
    expect(scoreByCategory(quiz, answers).every((result) => result.correct === 0)).toBe(true)
  })

  it('calcule les résultats partiels par catégorie', () => {
    const answers: AnswerRecord[] = quiz.map((question, index) => ({
      questionId: question.id,
      selectedIndex: index % 2 === 0
        ? question.correctIndex
        : ((question.correctIndex + 1) % 4) as 0 | 1 | 2 | 3,
    }))
    const categoryTotal = scoreByCategory(quiz, answers).reduce((sum, item) => sum + item.correct, 0)
    expect(scoreQuiz(quiz, answers)).toBe(10)
    expect(categoryTotal).toBe(10)
  })

  it('adapte le message au score', () => {
    expect(scoreMessage(20)).toBe('Impressionnant !')
    expect(scoreMessage(16)).toBe('Excellent score !')
    expect(scoreMessage(12)).toBe('Très bien joué !')
    expect(scoreMessage(8)).toBe('Belle tentative !')
    expect(scoreMessage(0)).toBe('Chaque question fait progresser !')
  })
})
