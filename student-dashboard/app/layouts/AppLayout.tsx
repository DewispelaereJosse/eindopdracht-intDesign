import { ViewTransition } from 'react'
import { Link, Outlet } from 'react-router'
import { LogoutDialog } from '~/components/settings/LogoutDialog'
import { SettingsDialog } from '~/components/settings/SettingsDialog'
import { Logo } from '~/components/nav/Logo'
import { SideNav } from '~/components/nav/SideNav'
import { TabBar } from '~/components/nav/TabBar'
import { Confetti } from '~/components/ui/Confetti'
import { Toast } from '~/components/ui/Toast'
import { StudyProvider } from '~/context/StudyContext'
import { ToastProvider } from '~/context/ToastContext'
import './AppLayout.css'

/**
 * Wat op elke pagina blijft staan: skip link, navigatie, dialogs en meldingen.
 *
 * View transition bij elke paginawissel: React Router zet een navigatie zelf
 * in een transition, dus <ViewTransition> rond <main> animeert meteen
 * (→ les View transitions). Wissels binnen een kaart (Dag/Week …) krijgen het
 * type 'in-kaart': dan doet de pagina niets en animeert enkel de kaart.
 */
export default function AppLayout() {
  return (
    <StudyProvider>
      <ToastProvider>
        <a href="#inhoud" className="c-skip-link">
          Naar de inhoud
        </a>

        <div className="c-app">
          <header className="c-app__mobile-header">
            <Link to="/" className="c-app__mobile-logo">
              <Logo />
              <span className="text-heading-20">Mijn studie</span>
            </Link>
          </header>

          <SideNav />

          <ViewTransition default={{ 'in-kaart': 'none', default: 'pagina' }}>
            <main id="inhoud" tabIndex={-1} className="c-app__main">
              <Outlet />
            </main>
          </ViewTransition>

          <TabBar />
        </div>

        <SettingsDialog />
        <LogoutDialog />
        <Confetti />
        <Toast />
      </ToastProvider>
    </StudyProvider>
  )
}
