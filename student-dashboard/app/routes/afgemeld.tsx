import { ButtonLink } from '~/components/ui/Button'
import { Logo } from '~/components/nav/Logo'
import './afgemeld.css'

/**
 * Na het uitloggen (Figma: 'Afgemeld'). Staat buiten de layout: geen
 * navigatie, dus deze pagina zet zelf een <main> en een <h1>.
 */
export default function SignedOutPage() {
  return (
    <main className="p-afgemeld">
      <title>Afgemeld · Mijn studie</title>
      <div className="p-afgemeld__card">
        <Logo />
        <h1 className="text-heading-32">Je bent afgemeld</h1>
        <p className="text-body-16 text-subtle">
          Tot de volgende keer. Je instellingen blijven bewaard op dit toestel.
        </p>
        <ButtonLink to="/" variant="primary">
          Opnieuw aanmelden
        </ButtonLink>
      </div>
    </main>
  )
}
