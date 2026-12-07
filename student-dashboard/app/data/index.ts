// Eén plek om de mock data te importeren (→ les React intro: mock data als JSON,
// geen fetch). Componenten importeren hieruit, niet rechtstreeks uit de JSON.
import assignmentsJson from './assignments.json'
import classJson from './class.json'
import contractsJson from './contracts.json'
import courseContentJson from './course-content.json'
import coursesJson from './courses.json'
import eventsJson from './events.json'
import messagesJson from './messages.json'
import progressJson from './progress.json'
import resultsJson from './results.json'
import scheduleJson from './schedule.json'
import sharesJson from './shares.json'
import type {
  AgendaShare,
  Assignment,
  CalendarEvent,
  ContractDocument,
  Course,
  CourseContent,
  Draft,
  Lesson,
  Message,
  Result,
  SentMessage,
} from './types'

export const courses = coursesJson as Course[]
export const initialAssignments = assignmentsJson as Assignment[]
export const schedule = scheduleJson as Lesson[]
export const initialEvents = eventsJson as CalendarEvent[]
export const results = resultsJson.results as Result[]
export const gradeScale = resultsJson.scale
export const progress = progressJson
export const studentClass = classJson
export const courseContents = courseContentJson.courses as CourseContent[]
export const attemptRules = courseContentJson.attemptRules

export const initialMessages = messagesJson.messages as Message[]
export const initialSent = messagesJson.sent as SentMessage[]
export const initialDrafts = messagesJson.drafts as Draft[]
export const messageRecipients = messagesJson.newMessage.recipients

export const initialShares = sharesJson as AgendaShare[]

export const contractCategories = contractsJson.categories
export const contractDocuments = contractsJson.documents as ContractDocument[]

export function findCourse(id: string | undefined) {
  return courses.find(course => course.id === id)
}

export function findCourseContent(id: string | undefined) {
  return courseContents.find(content => content.courseId === id)
}

export function findResult(courseId: string) {
  return results.find(result => result.courseId === courseId)
}
