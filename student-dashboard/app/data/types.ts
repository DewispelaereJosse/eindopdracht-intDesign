// Types voor de mock data in deze map. Ze beschrijven de vorm van de JSON.

export type CourseId = 'idv' | 'fe' | 'be' | 'db' | 'proj' | 'prog'

export interface Course {
  id: CourseId
  name: string
  /** Korte naam waar weinig plaats is (weekrooster), bv. "Frontend" */
  short: string
  year: number
  credits: number
  teacher: string
  icon: string
  note?: string
}

export type AssignmentStatus = 'te-doen' | 'ingediend' | 'te-laat'

export interface Attempt {
  nr: number
  submittedAt: string
  file: string
  tests?: string
}

export interface Assignment {
  id: string
  courseId: CourseId
  title: string
  deadline: string
  status: AssignmentStatus
  weight: number
  grade: number | null
  description: string
  feedback?: string
  submission: { accept: string; maxSize: string; text: string }
  attempts: Attempt[]
}

export type LessonType = 'les' | 'labo' | 'examen'

export interface Lesson {
  id: string
  courseId: CourseId
  type: LessonType
  start: string
  end: string
  room: string
  note?: string
}

export interface CalendarEvent {
  id: string
  title: string
  start: string
  end: string
  location: string
  createdBy: string
  /** De hele dag (zoals op een iPhone): geen uur, bovenaan in de agenda */
  allDay?: boolean
}

export interface Person {
  name: string
  initials: string
  role: string
}

export interface Message {
  id: string
  type: 'aankondiging' | 'gesprek'
  from: Person
  courseId: CourseId | null
  title?: string
  preview?: string
  text: string
  sentAt: string
  read: boolean
  canReply: boolean
}

export interface SentMessage {
  id: string
  to: Person
  replyTo?: string
  text: string
  sentAt: string
}

export interface Draft {
  id: string
  to: Person
  text: string
  savedAt: string
}

export interface CourseFile {
  id: string
  type: 'theorie' | 'labo' | 'oefening' | 'extra'
  label: string
  title: string
  format: string
  size: string
}

export interface CourseModule {
  id: string
  title: string
  description: string
  items: string
  weeks: string
  files: CourseFile[]
}

export interface Test {
  id: string
  title: string
  type: string
  date: string
  weight: number
  grade: number | null
  description: string
  details: { form: string; location: string; duration: string; bring: string }
  submission: {
    type: 'quiz' | 'upload' | 'form'
    opensAt: string
    closesAt: string
    text: string
  } | null
}

export interface CourseContent {
  courseId: CourseId
  description: string
  schedule: string
  modules: CourseModule[]
  tests: Test[]
}

export interface Result {
  courseId: CourseId
  average: number
  classAverage: number
  evaluations: number
}

/** Wat een ander van je agenda ziet (Figma: 'Agenda delen') */
export interface ShareOptions {
  schedule: boolean
  exams: boolean
  ownEvents: boolean
  location: boolean
}

export interface AgendaShare {
  id: string
  person: { name: string; program: string; year: number }
  /** true = deelt nu je agenda, false = kan je nog kiezen bij 'Delen met iemand' */
  active: boolean
  shares: ShareOptions
}

export type ContractStatus =
  | 'Goedgekeurd'
  | 'In behandeling'
  | 'Te ondertekenen'
  | 'Afgekeurd'

export interface ContractDocument {
  id: string
  category: string
  name: string
  file: string
  credits?: number
  status: ContractStatus
  reason?: string
  date: string
  source: 'school' | 'student'
}
