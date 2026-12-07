import { ButtonLink } from '~/components/ui/Button'
import { PageHeader } from '~/components/ui/PageHeader'

/** Elke onbekende URL komt hier (route '*'), met de navigatie er nog rond */
export default function NotFoundPage() {
  return (
    <>
      <title>Pagina niet gevonden · Mijn studie</title>
      <PageHeader title="Pagina niet gevonden" />
      <p className="text-body-16">
        Deze pagina bestaat niet (meer). Kies iets in het menu of ga terug naar
        de start.
      </p>
      <p>
        <ButtonLink to="/" variant="primary">
          Naar start
        </ButtonLink>
      </p>
    </>
  )
}
