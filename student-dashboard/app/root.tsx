import type { CSSProperties, ReactNode } from 'react'
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'
import type { Route } from './+types/root'
import { SettingsContext, useSettingsState } from './lib/settings'
import './styles/tokens.css'
import './styles/global.css'
// Kleine hover-animaties voor de gewone Lucide-iconen in knoppen en links
import './styles/lucide-icons.css'

// Sama Latin + de extra lettertypen (Seismic Latin, DigiBop, Coral Pixels)
// via Adobe Fonts: één kit (webproject 'student-dashboard'). preconnect:
// de verbinding met Adobe start meteen, zodat de letters sneller laden.
export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  {
    rel: 'preconnect',
    href: 'https://use.typekit.net',
    crossOrigin: 'anonymous',
  },
  { rel: 'stylesheet', href: 'https://use.typekit.net/cbx4fdx.css' },
]

/**
 * Het HTML-skelet. De instellingen komen als data-attributen op <html>:
 * tokens.css wisselt daarmee alleen de design tokens (thema, hoofdkleur …).
 * De state van de instellingen staat hier (het hoogste component), en gaat
 * via SettingsContext naar de rest van de app (lib/settings.ts).
 */
export function Layout({ children }: { children: ReactNode }) {
  const settingsState = useSettingsState()
  const { settings, isColorChanging } = settingsState

  // De eigen kleur is data (een keuze van de student), geen design token:
  // tokens.css maakt er de schaal brand-100 … brand-900 van.
  // viewTransitionName: enkel tijdens een kleurwissel, zodat React de
  // overvloeiing van de hele pagina laat staan (lib/settings.ts).
  const style = {
    ...(settings.brand === 'eigen' && { '--eigen-kleur': settings.customColor }),
    ...(isColorChanging && { viewTransitionName: 'root' }),
  } as CSSProperties

  return (
    <html
      lang="nl"
      data-theme={settings.theme}
      data-hoofdkleur={settings.brand}
      data-grijzen={settings.neutralGrays ? 'neutraal' : undefined}
      data-contrast={settings.highContrast ? 'hoog' : undefined}
      data-compact={settings.compact}
      data-lettertype={settings.font}
      data-tekstgrootte={settings.textSize}
      style={style}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {/* React 19: <Context value> zonder .Provider */}
        <SettingsContext value={settingsState}>{children}</SettingsContext>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

/** Wordt in de build in index.html gezet, tot React de app overneemt */
export function HydrateFallback() {
  return <title>Mijn studie</title>
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Er ging iets mis'
  let details = 'Probeer de pagina opnieuw te laden.'

  if (isRouteErrorResponse(error) && error.status === 404) {
    message = 'Pagina niet gevonden'
    details = 'Deze pagina bestaat niet (meer).'
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message
  }

  return (
    <main className="c-error">
      <title>{`${message} · Mijn studie`}</title>
      <h1 className="text-heading-32">{message}</h1>
      <p>{details}</p>
      <Link to="/">Naar Start</Link>
    </main>
  )
}
