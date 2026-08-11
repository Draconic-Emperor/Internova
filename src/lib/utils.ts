import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'KES') {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-KE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

export function formatRelativeTime(date: string | Date) {
  const now = new Date()
  const d = new Date(date)
  const diff = now.getTime() - d.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`
  return formatDate(date)
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function calculateProfileCompletion(student: {
  bio?: string | null
  course?: string | null
  year_of_study?: number | null
  graduation_year?: number | null
  cv_url?: string | null
  github_url?: string | null
  linkedin_url?: string | null
  skills?: unknown[]
  certifications?: unknown[]
  projects?: unknown[]
}): number {
  let score = 0
  const weights = {
    bio: 15,
    course: 10,
    year_of_study: 10,
    graduation_year: 5,
    cv_url: 20,
    github_url: 5,
    linkedin_url: 5,
    skills: 15,
    certifications: 5,
    projects: 10,
  }
  if (student.bio) score += weights.bio
  if (student.course) score += weights.course
  if (student.year_of_study) score += weights.year_of_study
  if (student.graduation_year) score += weights.graduation_year
  if (student.cv_url) score += weights.cv_url
  if (student.github_url) score += weights.github_url
  if (student.linkedin_url) score += weights.linkedin_url
  if (student.skills && student.skills.length > 0) score += weights.skills
  if (student.certifications && student.certifications.length > 0) score += weights.certifications
  if (student.projects && student.projects.length > 0) score += weights.projects
  return Math.min(100, score)
}

export function calculateMatchScore(
  studentSkills: string[],
  requiredSkills: string[],
  studentCourse?: string,
  preferredCourses?: string[]
): number {
  if (!requiredSkills || requiredSkills.length === 0) return 70
  const normalizedStudent = studentSkills.map((s) => s.toLowerCase())
  const normalizedRequired = requiredSkills.map((s) => s.toLowerCase())
  const matches = normalizedRequired.filter((s) =>
    normalizedStudent.some((ss) => ss.includes(s) || s.includes(ss))
  )
  let score = Math.round((matches.length / normalizedRequired.length) * 80)
  if (preferredCourses && studentCourse) {
    if (preferredCourses.some((c) => c.toLowerCase().includes(studentCourse.toLowerCase()))) {
      score = Math.min(100, score + 20)
    }
  } else {
    score = Math.min(100, score + 10)
  }
  return score
}
