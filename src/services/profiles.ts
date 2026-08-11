import { supabase } from '@/lib/supabase'
import { calculateProfileCompletion } from '@/lib/utils'
import type { Student, Employer, Profile } from '@/types'

export async function updateProfile(userId: string, payload: Partial<Profile>) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single()
  return { data: data as Profile | null, error }
}

export async function updateStudent(studentId: string, payload: Partial<Student>) {
  const completion = calculateProfileCompletion({
    bio: payload.bio,
    course: payload.course,
    year_of_study: payload.year_of_study,
    graduation_year: payload.graduation_year,
    cv_url: payload.cv_url,
    github_url: payload.github_url,
    linkedin_url: payload.linkedin_url,
    skills: payload.skills,
    certifications: payload.certifications,
    projects: payload.projects,
  })

  const { data, error } = await supabase
    .from('students')
    .update({ ...payload, profile_completion: completion, updated_at: new Date().toISOString() })
    .eq('id', studentId)
    .select('*, institution:institutions(*), skills:student_skills(*, skill:skills(*)), certifications(*), projects(*)')
    .single()
  return { data: data as Student | null, error }
}

export async function updateEmployer(employerId: string, payload: Partial<Employer>) {
  const { data, error } = await supabase
    .from('employers')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', employerId)
    .select()
    .single()
  return { data: data as Employer | null, error }
}

export async function uploadFile(bucket: string, path: string, file: File) {
  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: true,
    contentType: file.type,
  })
  if (error) return { url: null, error }
  const { data: publicUrl } = supabase.storage.from(bucket).getPublicUrl(data.path)
  return { url: publicUrl.publicUrl, error: null }
}

export async function listSkills() {
  const { data, error } = await supabase.from('skills').select('*').order('name')
  return { data: data || [], error }
}

export async function setStudentSkills(studentId: string, skillIds: string[]) {
  await supabase.from('student_skills').delete().eq('student_id', studentId)
  if (skillIds.length === 0) return { error: null }
  const rows = skillIds.map((skill_id) => ({ student_id: studentId, skill_id, proficiency: 'intermediate' }))
  const { error } = await supabase.from('student_skills').insert(rows)
  return { error }
}
