import { supabase } from '@/lib/supabase'
import type { Application, ApplicationStatus } from '@/types'
import { calculateMatchScore } from '@/lib/utils'

export async function applyToOpportunity(params: {
  opportunityId: string
  studentId: string
  coverLetter?: string
  studentSkills?: string[]
  requiredSkills?: string[]
  studentCourse?: string
  preferredCourses?: string[]
}) {
  const match_score = calculateMatchScore(
    params.studentSkills || [],
    params.requiredSkills || [],
    params.studentCourse,
    params.preferredCourses
  )

  const { data, error } = await supabase
    .from('applications')
    .insert({
      opportunity_id: params.opportunityId,
      student_id: params.studentId,
      cover_letter: params.coverLetter || null,
      match_score,
      status: 'submitted',
    })
    .select()
    .single()

  if (!error) {
    // increment applications_count
    await supabase.rpc('increment_application_count', { opp_id: params.opportunityId }).maybeSingle()
    // fallback if RPC missing
    const { data: opp } = await supabase.from('opportunities').select('applications_count').eq('id', params.opportunityId).single()
    if (opp) {
      await supabase.from('opportunities').update({ applications_count: (opp.applications_count || 0) + 1 }).eq('id', params.opportunityId)
    }
  }

  return { data: data as Application | null, error }
}

export async function listStudentApplications(studentId: string) {
  const { data, error } = await supabase
    .from('applications')
    .select('*, opportunity:opportunities(*, employer:employers(company_name, logo_url))')
    .eq('student_id', studentId)
    .order('applied_at', { ascending: false })
  return { data: (data as Application[]) || [], error }
}

export async function listOpportunityApplications(opportunityId: string) {
  const { data, error } = await supabase
    .from('applications')
    .select('*, student:students(*, profile:profiles(full_name, email, avatar_url, county))')
    .eq('opportunity_id', opportunityId)
    .order('match_score', { ascending: false })
  return { data: (data as Application[]) || [], error }
}

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
  notes?: string,
  changedBy?: string
) {
  const { data, error } = await supabase
    .from('applications')
    .update({ status, employer_notes: notes, updated_at: new Date().toISOString() })
    .eq('id', applicationId)
    .select()
    .single()

  if (!error) {
    await supabase.from('application_status_history').insert({
      application_id: applicationId,
      status,
      notes: notes || null,
      changed_by: changedBy || null,
    })
  }

  return { data: data as Application | null, error }
}

export async function hasApplied(studentId: string, opportunityId: string) {
  const { data } = await supabase
    .from('applications')
    .select('id')
    .eq('student_id', studentId)
    .eq('opportunity_id', opportunityId)
    .maybeSingle()
  return Boolean(data)
}
