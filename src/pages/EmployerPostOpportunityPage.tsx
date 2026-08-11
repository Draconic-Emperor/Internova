import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { useAuthStore } from '@/stores/authStore'
import { createOpportunity } from '@/services/opportunities'
import { KENYAN_COUNTIES, INDUSTRIES, OPPORTUNITY_TYPE_LABELS, type OpportunityType, type WorkMode, type PaymentStatus } from '@/types'
import { isSupabaseConfigured } from '@/lib/supabase'
import toast from 'react-hot-toast'

export function EmployerPostOpportunityPage() {
  const { user, employer } = useAuthStore()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    requirements: '',
    responsibilities: '',
    opportunity_type: 'internship' as OpportunityType,
    industry: '',
    county: '',
    location: '',
    work_mode: 'onsite' as WorkMode,
    duration_months: '',
    stipend_amount: '',
    payment_status: 'stipend' as PaymentStatus,
    slots: '1',
    deadline: '',
    required_skills: '',
    preferred_courses: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || user.role !== 'employer') {
      toast.error('Employer account required')
      return
    }
    setLoading(true)
    try {
      if (!isSupabaseConfigured) {
        toast.success('Demo mode: opportunity would be created')
        navigate('/employer/dashboard')
        return
      }
      const { data, error } = await createOpportunity({
        employer_id: user.id,
        title: form.title,
        description: form.description,
        requirements: form.requirements || undefined,
        responsibilities: form.responsibilities || undefined,
        opportunity_type: form.opportunity_type,
        industry: form.industry || undefined,
        county: form.county || undefined,
        location: form.location || undefined,
        work_mode: form.work_mode,
        duration_months: form.duration_months ? Number(form.duration_months) : undefined,
        stipend_amount: form.stipend_amount ? Number(form.stipend_amount) : undefined,
        payment_status: form.payment_status,
        slots: Number(form.slots) || 1,
        deadline: form.deadline || undefined,
        required_skills: form.required_skills
          ? form.required_skills.split(',').map((s) => s.trim()).filter(Boolean)
          : undefined,
        preferred_courses: form.preferred_courses
          ? form.preferred_courses.split(',').map((s) => s.trim()).filter(Boolean)
          : undefined,
        is_active: true,
      })
      if (error) throw error
      toast.success('Opportunity published!')
      navigate(`/opportunities/${data?.id || ''}`)
    } catch (err: any) {
      toast.error(err.message || 'Failed to create opportunity')
    } finally {
      setLoading(false)
    }
  }

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Post an Opportunity</h1>
      <p className="text-slate-500 mb-8">
        {employer?.company_name ? `Posting as ${employer.company_name}` : 'Reach students across Kenya'}
      </p>

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <h2 className="font-semibold">Basic details</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Title *</label>
              <Input className="mt-1" required value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Software Engineering Intern" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Type *</label>
                <Select className="mt-1" value={form.opportunity_type} onChange={(e) => set('opportunity_type', e.target.value)}>
                  {Object.entries(OPPORTUNITY_TYPE_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Industry</label>
                <Select className="mt-1" value={form.industry} onChange={(e) => set('industry', e.target.value)}>
                  <option value="">Select</option>
                  {INDUSTRIES.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </Select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Description *</label>
              <Textarea className="mt-1" required rows={6} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Describe the role, team, and what interns will work on..." />
            </div>
            <div>
              <label className="text-sm font-medium">Requirements</label>
              <Textarea className="mt-1" rows={3} value={form.requirements} onChange={(e) => set('requirements', e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium">Responsibilities</label>
              <Textarea className="mt-1" rows={3} value={form.responsibilities} onChange={(e) => set('responsibilities', e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <h2 className="font-semibold">Location & terms</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">County</label>
                <Select className="mt-1" value={form.county} onChange={(e) => set('county', e.target.value)}>
                  <option value="">Select</option>
                  {KENYAN_COUNTIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Work mode</label>
                <Select className="mt-1" value={form.work_mode} onChange={(e) => set('work_mode', e.target.value)}>
                  <option value="onsite">Onsite</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </Select>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium">Duration (months)</label>
                <Input className="mt-1" type="number" value={form.duration_months} onChange={(e) => set('duration_months', e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium">Stipend (KES/mo)</label>
                <Input className="mt-1" type="number" value={form.stipend_amount} onChange={(e) => set('stipend_amount', e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium">Slots</label>
                <Input className="mt-1" type="number" value={form.slots} onChange={(e) => set('slots', e.target.value)} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Payment</label>
                <Select className="mt-1" value={form.payment_status} onChange={(e) => set('payment_status', e.target.value)}>
                  <option value="unpaid">Unpaid</option>
                  <option value="stipend">Stipend</option>
                  <option value="paid">Paid salary</option>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Deadline</label>
                <Input className="mt-1" type="date" value={form.deadline} onChange={(e) => set('deadline', e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <h2 className="font-semibold">Skills & courses</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Required skills (comma-separated)</label>
              <Input className="mt-1" value={form.required_skills} onChange={(e) => set('required_skills', e.target.value)} placeholder="JavaScript, React, Communication" />
            </div>
            <div>
              <label className="text-sm font-medium">Preferred courses (comma-separated)</label>
              <Input className="mt-1" value={form.preferred_courses} onChange={(e) => set('preferred_courses', e.target.value)} placeholder="Computer Science, IT" />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" loading={loading}>Publish Opportunity</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/employer/dashboard')}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
