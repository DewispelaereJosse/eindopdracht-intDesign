// Route config (→ les Routing in React: index, route, layout).
// De layout (navigatie + <Outlet />) is geen deel van de URL.
import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes'

export default [
  layout('layouts/AppLayout.tsx', [
    index('routes/start.tsx'),
    route('agenda', 'routes/agenda.tsx'),
    route('berichten', 'routes/berichten.tsx', [
      index('routes/berichten-leeg.tsx'),
      route(':messageId', 'routes/bericht.tsx'),
    ]),
    route('vakken', 'routes/vakken.tsx'),
    route('vakken/:courseId', 'routes/vak.tsx', [
      index('routes/vak-overzicht.tsx'),
      route('opdrachten/:assignmentId', 'routes/opdracht.tsx'),
      route('toetsen/:testId', 'routes/toets.tsx'),
    ]),
    route('studieoverzicht', 'routes/studieoverzicht.tsx', [
      index('routes/voortgang.tsx'),
      route('contracten', 'routes/contracten.tsx'),
    ]),
    route('klas', 'routes/klas.tsx'),
    route('profiel', 'routes/profiel.tsx'),
    route('meer', 'routes/meer.tsx'),
    route('*', 'routes/niet-gevonden.tsx'),
  ]),
  route('afgemeld', 'routes/afgemeld.tsx'),
] satisfies RouteConfig
