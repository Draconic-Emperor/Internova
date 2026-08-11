export type UserRole = 'student' | 'employer' | 'institution' | 'admin'
export type OpportunityType = 'attachment' | 'internship' | 'graduate_trainee' | 'apprenticeship' | 'entry_level'
export type WorkMode = 'onsite' | 'remote' | 'hybrid'
export type ApplicationStatus = 'submitted' | 'viewed' | 'shortlisted' | 'interview' | 'accepted' | 'rejected' | 'withdrawn'
export type PaymentStatus = 'unpaid' | 'paid' | 'stipend'
export type VerificationStatus = 'pending' | 'verified' | 'rejected'

export interface Profile {
  id: string
  email: string
  full_name: string
  phone?: string
  avatar_url?: string
  role: UserRole
  county?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Student {
  id: string
  institution_id?: string
  course?: string
  year_of_study?: number
  graduation_year?: number
  student_id_number?: string
  bio?: string
  github_url?: string
  linkedin_url?: string
  portfolio_url?: string
  personal_website?: string
  cv_url?: string
  profile_completion: number
  is_verified: boolean
  verification_status: VerificationStatus
  created_at: string
  updated_at: string
  profile?: Profile
  institution?: Institution
  skills?: StudentSkill[]
  certifications?: Certification[]
  projects?: Project[]
  badges?: StudentBadge[]
}

export interface Employer {
  id: string
  company_name: string
  company_slug?: string
  logo_url?: string
  description?: string
  website?: string
  industry?: string
  company_size?: string
  founded_year?: number
  headquarters_county?: string
  social_linkedin?: string
  social_twitter?: string
  social_facebook?: string
  is_verified: boolean
  verification_status: VerificationStatus
  created_at: string
  updated_at: string
  profile?: Profile
}

export interface Institution {
  id: string
  name: string
  slug: string
  type: 'university' | 'polytechnic' | 'tvet' | 'college'
  county?: string
  logo_url?: string
  website?: string
  description?: string
  contact_email?: string
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  name: string
  category?: string
}

export interface StudentSkill {
  id: string
  student_id: string
  skill_id: string
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  skill?: Skill
}

export interface Certification {
  id: string
  student_id: string
  name: string
  issuer?: string
  issue_date?: string
  expiry_date?: string
  credential_url?: string
}

export interface Project {
  id: string
  student_id: string
  title: string
  description?: string
  technologies?: string[]
  project_url?: string
  github_url?: string
  start_date?: string
  end_date?: string
}

export interface Opportunity {
  id: string
  employer_id: string
  title: string
  slug?: string
  description: string
  requirements?: string
  responsibilities?: string
  opportunity_type: OpportunityType
  industry?: string
  county?: string
  location?: string
  work_mode: WorkMode
  duration_months?: number
  stipend_amount?: number
  currency: string
  payment_status: PaymentStatus
  slots: number
  applications_count: number
  views_count: number
  is_active: boolean
  is_featured: boolean
  deadline?: string
  start_date?: string
  required_skills?: string[]
  preferred_courses?: string[]
  min_year_of_study?: number
  created_at: string
  updated_at: string
  closed_at?: string
  employer?: Employer
  match_score?: number
}

export interface Application {
  id: string
  opportunity_id: string
  student_id: string
  status: ApplicationStatus
  cover_letter?: string
  match_score?: number
  employer_notes?: string
  applied_at: string
  updated_at: string
  opportunity?: Opportunity
  student?: Student
}

export interface Notification {
  id: string
  user_id: string
  type: 'application' | 'message' | 'system' | 'opportunity' | 'badge'
  title: string
  body?: string
  link?: string
  is_read: boolean
  metadata?: Record<string, unknown>
  created_at: string
}

export interface Badge {
  id: string
  name: string
  description?: string
  icon?: string
  criteria?: string
}

export interface StudentBadge {
  id: string
  student_id: string
  badge_id: string
  earned_at: string
  badge?: Badge
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  is_read: boolean
  created_at: string
  sender?: Profile
}

export const KENYAN_COUNTIES = [
  'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Uasin Gishu', 'Kiambu',
  'Machakos', 'Kajiado', 'Kilifi', 'Kwale', 'Nyeri', 'Meru', 'Kakamega',
  'Bungoma', 'Kisii', 'Nyandarua', 'Murang\'a', 'Kirinyaga', 'Embu',
  'Tharaka-Nithi', 'Kitui', 'Makueni', 'Garissa', 'Wajir', 'Mandera',
  'Marsabit', 'Isiolo', 'Turkana', 'West Pokot', 'Samburu', 'Trans Nzoia',
  'Elgeyo-Marakwet', 'Nandi', 'Baringo', 'Laikipia', 'Narok', 'Bomet',
  'Kericho', 'Vihiga', 'Busia', 'Siaya', 'Homa Bay', 'Migori', 'Nyamira',
  'Taita-Taveta', 'Lamu', 'Tana River'
] as const

export const INDUSTRIES = [
  'Technology', 'Finance & Banking', 'Healthcare', 'Education',
  'Manufacturing', 'Agriculture', 'Hospitality & Tourism', 'Media & Communications',
  'Construction', 'Energy', 'Retail', 'Logistics & Transport',
  'Government', 'NGO & Development', 'Legal', 'Consulting',
  'Telecommunications', 'Insurance', 'Real Estate', 'Other'
] as const

export const OPPORTUNITY_TYPE_LABELS: Record<OpportunityType, string> = {
  attachment: 'Attachment',
  internship: 'Internship',
  graduate_trainee: 'Graduate Trainee',
  apprenticeship: 'Apprenticeship',
  entry_level: 'Entry Level',
}
