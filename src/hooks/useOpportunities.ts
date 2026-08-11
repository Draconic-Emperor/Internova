import { useState, useEffect, useCallback } from 'react'
import { listOpportunities, type OpportunityFilters } from '@/services/opportunities'
import type { Opportunity } from '@/types'
import { isSupabaseConfigured } from '@/lib/supabase'

const FALLBACK: Opportunity[] = [
  { id: '1', employer_id: '', title: 'Software Engineering Intern', description: '', opportunity_type: 'internship', county: 'Nairobi', industry: 'Technology', work_mode: 'hybrid', duration_months: 3, stipend_amount: 25000, currency: 'KES', payment_status: 'stipend', slots: 5, applications_count: 45, views_count: 200, is_active: true, is_featured: true, created_at: '', updated_at: '', employer: { id: '', company_name: 'Safaricom PLC', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '2', employer_id: '', title: 'Industrial Attachment – Accounting', description: '', opportunity_type: 'attachment', county: 'Mombasa', industry: 'Finance & Banking', work_mode: 'onsite', duration_months: 3, stipend_amount: 15000, currency: 'KES', payment_status: 'stipend', slots: 3, applications_count: 28, views_count: 120, is_active: true, is_featured: true, created_at: '', updated_at: '', employer: { id: '', company_name: 'KCB Bank Group', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '3', employer_id: '', title: 'Graduate Trainee Programme', description: '', opportunity_type: 'graduate_trainee', county: 'Nairobi', industry: 'Finance & Banking', work_mode: 'onsite', duration_months: 12, stipend_amount: 40000, currency: 'KES', payment_status: 'paid', slots: 20, applications_count: 90, views_count: 400, is_active: true, is_featured: true, created_at: '', updated_at: '', employer: { id: '', company_name: 'Equity Group', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '4', employer_id: '', title: 'Electrical Engineering Apprentice', description: '', opportunity_type: 'apprenticeship', county: 'Nakuru', industry: 'Energy', work_mode: 'onsite', duration_months: 6, stipend_amount: 18000, currency: 'KES', payment_status: 'stipend', slots: 4, applications_count: 15, views_count: 80, is_active: true, is_featured: false, created_at: '', updated_at: '', employer: { id: '', company_name: 'Kenya Power', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '5', employer_id: '', title: 'Digital Marketing Intern', description: '', opportunity_type: 'internship', county: 'Nairobi', industry: 'Retail', work_mode: 'hybrid', duration_months: 4, stipend_amount: 20000, currency: 'KES', payment_status: 'stipend', slots: 2, applications_count: 33, views_count: 150, is_active: true, is_featured: false, created_at: '', updated_at: '', employer: { id: '', company_name: 'Jumia Kenya', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '6', employer_id: '', title: 'Nursing Clinical Attachment', description: '', opportunity_type: 'attachment', county: 'Nairobi', industry: 'Healthcare', work_mode: 'onsite', duration_months: 3, stipend_amount: 0, currency: 'KES', payment_status: 'unpaid', slots: 10, applications_count: 50, views_count: 180, is_active: true, is_featured: false, created_at: '', updated_at: '', employer: { id: '', company_name: 'Kenyatta National Hospital', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '7', employer_id: '', title: 'Agribusiness Intern', description: '', opportunity_type: 'internship', county: 'Kiambu', industry: 'Agriculture', work_mode: 'onsite', duration_months: 3, stipend_amount: 15000, currency: 'KES', payment_status: 'stipend', slots: 3, applications_count: 12, views_count: 60, is_active: true, is_featured: false, created_at: '', updated_at: '', employer: { id: '', company_name: 'Twiga Foods', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
  { id: '8', employer_id: '', title: 'Entry Level Data Analyst', description: '', opportunity_type: 'entry_level', county: 'Nairobi', industry: 'Technology', work_mode: 'hybrid', duration_months: undefined, stipend_amount: 60000, currency: 'KES', payment_status: 'paid', slots: 2, applications_count: 70, views_count: 300, is_active: true, is_featured: true, created_at: '', updated_at: '', employer: { id: '', company_name: 'M-KOPA', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' } },
]

export function useOpportunities(filters: OpportunityFilters = {}) {
  const [data, setData] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      if (!isSupabaseConfigured) {
        let result = FALLBACK
        if (filters.county) result = result.filter((o) => o.county === filters.county)
        if (filters.industry) result = result.filter((o) => o.industry === filters.industry)
        if (filters.type) result = result.filter((o) => o.opportunity_type === filters.type)
        if (filters.paidOnly) result = result.filter((o) => o.payment_status !== 'unpaid')
        if (filters.search) {
          const q = filters.search.toLowerCase()
          result = result.filter(
            (o) => o.title.toLowerCase().includes(q) || o.employer?.company_name?.toLowerCase().includes(q)
          )
        }
        setData(result)
      } else {
        const { data: rows, error: err } = await listOpportunities(filters)
        if (err) throw err
        setData(rows.length ? rows : FALLBACK)
      }
    } catch (e: any) {
      setError(e.message || 'Failed to load opportunities')
      setData(FALLBACK)
    } finally {
      setLoading(false)
    }
  }, [filters.search, filters.county, filters.industry, filters.type, filters.paidOnly, filters.workMode])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { data, loading, error, refresh }
}
