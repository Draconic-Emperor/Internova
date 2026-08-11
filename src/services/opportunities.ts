import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import type { Opportunity, OpportunityType, WorkMode } from '@/types'

export interface OpportunityFilters {
  search?: string
  county?: string
  industry?: string
  type?: OpportunityType | ''
  paidOnly?: boolean
  workMode?: WorkMode | ''
}

export async function listOpportunities(filters: OpportunityFilters = {}) {
  if (!isSupabaseConfigured) return { data: [] as Opportunity[], error: null }

  let query = supabase
    .from('opportunities')
    .select('*, employer:employers(id, company_name, logo_url, industry, headquarters_county)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (filters.county) query = query.eq('county', filters.county)
  if (filters.industry) query = query.eq('industry', filters.industry)
  if (filters.type) query = query.eq('opportunity_type', filters.type)
  if (filters.workMode) query = query.eq('work_mode', filters.workMode)
  if (filters.paidOnly) query = query.in('payment_status', ['paid', 'stipend'])
  if (filters.search) {
    query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
  }

  const { data, error } = await query
  return { data: (data as Opportunity[]) || [], error }
}

export async function getOpportunity(id: string) {
  if (!isSupabaseConfigured) return { data: null, error: null }
  const { data, error } = await supabase
    .from('opportunities')
    .select('*, employer:employers(*)')
    .eq('id', id)
    .single()
  return { data: data as Opportunity | null, error }
}

export async function createOpportunity(payload: Partial<Opportunity> & { employer_id: string; title: string; description: string; opportunity_type: OpportunityType }) {
  const { data, error } = await supabase
    .from('opportunities')
    .insert(payload)
    .select()
    .single()
  return { data: data as Opportunity | null, error }
}

export async function updateOpportunity(id: string, payload: Partial<Opportunity>) {
  const { data, error } = await supabase
    .from('opportunities')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  return { data: data as Opportunity | null, error }
}

export async function closeOpportunity(id: string) {
  return updateOpportunity(id, { is_active: false, closed_at: new Date().toISOString() })
}

export async function listEmployerOpportunities(employerId: string) {
  const { data, error } = await supabase
    .from('opportunities')
    .select('*')
    .eq('employer_id', employerId)
    .order('created_at', { ascending: false })
  return { data: (data as Opportunity[]) || [], error }
}
