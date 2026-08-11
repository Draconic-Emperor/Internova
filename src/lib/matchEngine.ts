/**
 * AI Recommendation Engine – Career Match Score & Skill Gap Analysis
 * Pure client-side scoring (can be moved to Supabase Edge Function later)
 */

export interface MatchInput {
  studentSkills: string[]
  requiredSkills: string[]
  studentCourse?: string
  preferredCourses?: string[]
  studentCounty?: string
  opportunityCounty?: string
  yearOfStudy?: number
  minYearOfStudy?: number
}

export interface MatchResult {
  score: number
  matchedSkills: string[]
  missingSkills: string[]
  courseMatch: boolean
  locationMatch: boolean
  yearEligible: boolean
  recommendations: string[]
}

export function computeMatchScore(input: MatchInput): MatchResult {
  const {
    studentSkills = [],
    requiredSkills = [],
    studentCourse,
    preferredCourses = [],
    studentCounty,
    opportunityCounty,
    yearOfStudy,
    minYearOfStudy,
  } = input

  const norm = (s: string) => s.toLowerCase().trim()
  const sSkills = studentSkills.map(norm)
  const rSkills = requiredSkills.map(norm)

  const matchedSkills = requiredSkills.filter((rs) =>
    sSkills.some((ss) => ss.includes(norm(rs)) || norm(rs).includes(ss))
  )
  const missingSkills = requiredSkills.filter((rs) => !matchedSkills.includes(rs))

  let score = 0
  if (rSkills.length > 0) {
    score = Math.round((matchedSkills.length / rSkills.length) * 60)
  } else {
    score = 50
  }

  const courseMatch =
    !!studentCourse &&
    preferredCourses.some((c) => norm(c).includes(norm(studentCourse)) || norm(studentCourse).includes(norm(c)))
  if (courseMatch) score += 20
  else if (preferredCourses.length === 0) score += 10

  const locationMatch =
    !opportunityCounty ||
    !studentCounty ||
    norm(studentCounty) === norm(opportunityCounty) ||
    opportunityCounty === 'Remote'
  if (locationMatch) score += 10

  const yearEligible = !minYearOfStudy || !yearOfStudy || yearOfStudy >= minYearOfStudy
  if (yearEligible) score += 10

  score = Math.min(100, Math.max(0, score))

  const recommendations: string[] = []
  if (missingSkills.length > 0) {
    recommendations.push(`Learn: ${missingSkills.slice(0, 3).join(', ')} to improve your match`)
  }
  if (!courseMatch && preferredCourses.length > 0) {
    recommendations.push(`This role prefers: ${preferredCourses.join(', ')}`)
  }
  if (!locationMatch) {
    recommendations.push(`This opportunity is in ${opportunityCounty} – consider relocation or remote options`)
  }
  if (score >= 85) {
    recommendations.push('Strong match! Apply with a tailored cover letter.')
  } else if (score >= 60) {
    recommendations.push('Good potential match. Highlight transferable skills in your application.')
  }

  return {
    score,
    matchedSkills,
    missingSkills,
    courseMatch,
    locationMatch,
    yearEligible,
    recommendations,
  }
}

export function suggestCareerPaths(skills: string[], course?: string): string[] {
  const skillSet = new Set(skills.map((s) => s.toLowerCase()))
  const paths: string[] = []

  if (skillSet.has('javascript') || skillSet.has('typescript') || skillSet.has('react')) {
    paths.push('Frontend Developer', 'Full-Stack Engineer', 'Software Engineer')
  }
  if (skillSet.has('python') || skillSet.has('data analysis') || skillSet.has('sql')) {
    paths.push('Data Analyst', 'Data Scientist', 'Business Intelligence Analyst')
  }
  if (skillSet.has('accounting') || course?.toLowerCase().includes('finance')) {
    paths.push('Financial Analyst', 'Accountant', 'Audit Associate')
  }
  if (skillSet.has('nursing') || course?.toLowerCase().includes('nursing')) {
    paths.push('Registered Nurse', 'Clinical Officer', 'Public Health Officer')
  }
  if (skillSet.has('digital marketing')) {
    paths.push('Digital Marketing Specialist', 'Social Media Manager', 'Growth Marketer')
  }
  if (paths.length === 0) {
    paths.push('Graduate Trainee', 'Management Trainee', 'Entry-Level Associate')
  }
  return paths.slice(0, 5)
}
