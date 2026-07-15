import { Sparkles } from 'lucide-react'

export function AppHeader() {
  return (
    <header className="app-header">
      <a className="brand" href="/" aria-label="Le Grand Quiz, recommencer">
        <span className="brand__mark"><Sparkles aria-hidden="true" /></span>
        <span>Le Grand Quiz</span>
      </a>
      <span className="app-header__note">20 questions · 6 univers</span>
    </header>
  )
}
