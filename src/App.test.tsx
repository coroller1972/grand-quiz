import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { App } from './App'

Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })

describe('Le Grand Quiz', () => {
  it('propose trois niveaux et démarre celui qui est choisi', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Choisissez votre défi' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Facile/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Moyen/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Difficile/ })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Facile/ }))
    expect(screen.getByText(/Niveau Facile/)).toBeInTheDocument()
    expect(screen.getAllByText('Question 1 sur 20').length).toBeGreaterThan(0)
  })

  it('impose une sélection et ne révèle rien avant le résultat', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Moyen/ }))

    expect(screen.getByRole('button', { name: 'Valider et continuer' })).toBeDisabled()
    expect(screen.queryByText('Bonne réponse')).not.toBeInTheDocument()

    await user.click(screen.getAllByRole('radio')[0])
    expect(screen.getByRole('button', { name: 'Valider et continuer' })).toBeEnabled()
  })

  it('parcourt les 20 questions, affiche le résultat, puis la correction et rejoue', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Difficile/ }))

    for (let question = 1; question <= 20; question += 1) {
      expect(screen.getAllByText(`Question ${question} sur 20`).length).toBeGreaterThan(0)
      await user.click(screen.getAllByRole('radio')[0])
      const buttonName = question === 20 ? 'Voir mon résultat' : 'Valider et continuer'
      await user.click(screen.getByRole('button', { name: buttonName }))
      if (question < 20) expect(screen.queryByText('Bonne réponse')).not.toBeInTheDocument()
    }

    expect(screen.getByRole('heading', { name: 'Bravo !' })).toBeInTheDocument()
    expect(screen.getByText(/\/ 20/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Revoir les réponses' }))
    expect(screen.getByRole('heading', { name: 'Les 20 réponses' })).toBeInTheDocument()
    expect(screen.getAllByText('Pourquoi ?')).toHaveLength(20)

    await user.click(screen.getByRole('button', { name: 'Nouvelle partie' }))
    expect(screen.getAllByText('Question 1 sur 20').length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: 'Valider et continuer' })).toBeDisabled()
  }, 15000)
})
