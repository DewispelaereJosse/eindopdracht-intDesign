// Lucide-icoon per vak. In courses.json staat de naam, hier het icoon.
import {
  BookOpen,
  CodeXml,
  Database,
  Kanban,
  PenTool,
  Server,
  Terminal,
  type LucideIcon,
} from 'lucide-react'

const COURSE_ICONS: Record<string, LucideIcon> = {
  'pen-tool': PenTool,
  'code-xml': CodeXml,
  server: Server,
  database: Database,
  kanban: Kanban,
  terminal: Terminal,
}

/** Decoratief: de vaknaam staat er altijd als tekst bij */
export function CourseIcon({ name }: { name: string }) {
  const Icon = COURSE_ICONS[name] ?? BookOpen
  return <Icon aria-hidden="true" />
}
