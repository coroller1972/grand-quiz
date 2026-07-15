import { Atom, Lightbulb, Pencil, Rocket } from 'lucide-react'

export function Doodles({ celebration = false }: { readonly celebration?: boolean }) {
  return (
    <div className={`doodles${celebration ? ' doodles--celebration' : ''}`} aria-hidden="true">
      <span className="doodle doodle--sun" />
      <span className="doodle doodle--dots">••••<br />••••</span>
      <span className="doodle doodle--pencil"><Pencil /></span>
      <span className="doodle doodle--bulb"><Lightbulb /></span>
      <span className="doodle doodle--atom"><Atom /></span>
      <span className="doodle doodle--rocket"><Rocket /></span>
      <span className="doodle doodle--triangle" />
      <span className="doodle doodle--orbit" />
      {celebration ? (
        <>
          <span className="confetti confetti--one" />
          <span className="confetti confetti--two" />
          <span className="confetti confetti--three" />
          <span className="confetti confetti--four" />
          <span className="confetti confetti--five" />
          <span className="confetti confetti--six" />
        </>
      ) : null}
    </div>
  )
}
