import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapPin, Clock, Banknote, Building2, ArrowLeft, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { Textarea } from '@/components/ui/Input'
import { getOpportunity } from '@/services/opportunities'
import { applyToOpportunity, hasApplied } from '@/services/applications'
import { useAuthStore } from '@/stores/authStore'
import { OPPORTUNITY_TYPE_LABELS, type Opportunity } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'
import { isSupabaseConfigured } from '@/lib/supabase'
import toast from 'react-hot-toast'

export function OpportunityDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user, student } = useAuthStore()
  const navigate = useNavigate()
  const [opp, setOpp] = useState<Opportunity | null>(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [alreadyApplied, setAlreadyApplied] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [showApply, setShowApply] = useState(false)

  useEffect(() => {
    if (!id) return
    ;(async () => {
      setLoading(true)
      if (isSupabaseConfigured) {
        const { data } = await getOpportunity(id)
        setOpp(data)
        if (user?.role === 'student' && data) {
          const applied = await hasApplied(user.id, data.id)
          setAlreadyApplied(applied)
        }
      } else {
        // fallback mock for demo
        setOpp({
          id,
          employer_id: '',
          title: 'Software Engineering Intern',
          description:
            'Join our engineering team to build products used by millions of Kenyans. You will work on real features, pair with senior engineers, and ship to production.\n\nRequirements:\n- Currently enrolled in Computer Science or related field\n- Basic knowledge of JavaScript/TypeScript\n- Strong problem-solving skills\n\nWhat you will gain:\n- Mentorship from senior engineers\n- Production experience\n- Potential full-time offer',
          opportunity_type: 'internship',
          county: 'Nairobi',
          industry: 'Technology',
          work_mode: 'hybrid',
          duration_months: 3,
          stipend_amount: 25000,
          currency: 'KES',
          payment_status: 'stipend',
          slots: 5,
          applications_count: 45,
          views_count: 200,
          is_active: true,
          is_featured: true,
          required_skills: ['JavaScript', 'React', 'TypeScript'],
          preferred_courses: ['Computer Science', 'Software Engineering'],
          deadline: new Date(Date.now() + 30 * 86400000).toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          employer: {
            id: '',
            company_name: 'Safaricom PLC',
            description: 'Kenya leading telecommunications company',
            industry: 'Technology',
            is_verified: true,
            verification_status: 'verified',
            created_at: '',
            updated_at: '',
          },
        })
      }
      setLoading(false)
    })()
  }, [id, user])

  const handleApply = async () => {
    if (!user || user.role !== 'student') {
      toast.error('Please sign in as a student to apply')
      navigate('/login')
      return
    }
    if (!opp) return
    setApplying(true)
    try {
      if (!isSupabaseConfigured) {
        toast.success('Demo mode: application recorded locally')
        setAlreadyApplied(true)
        setShowApply(false)
        return
      }
      const skills = student?.skills?.map((s) => s.skill?.name || '').filter(Boolean) || []
      const { error } = await applyToOpportunity({
        opportunityId: opp.id,
        studentId: user.id,
        coverLetter,
        studentSkills: skills,
        requiredSkills: opp.required_skills || [],
        studentCourse: student?.course,
        preferredCourses: opp.preferred_courses || [],
      })
      if (error) throw error
      toast.success('Application submitted!')
      setAlreadyApplied(true)
      setShowApply(false)
    } catch (e: any) {
      toast.error(e.message || 'Failed to apply. You may have already applied.')
    } finally {
      setApplying(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!opp) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-lg text-slate-600">Opportunity not found</p>
        <Link to="/opportunities" className="text-primary font-medium mt-4 inline-block">
          ← Back to opportunities
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/opportunities" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to opportunities
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start gap-6 mb-8">
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shrink-0">
          {(opp.employer?.company_name || 'CO').slice(0, 2)}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{opp.title}</h1>
          <p className="mt-1 text-slate-600 flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            {opp.employer?.company_name}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="primary">{OPPORTUNITY_TYPE_LABELS[opp.opportunity_type]}</Badge>
            {opp.county && (
              <Badge>
                <MapPin className="h-3 w-3 mr-1" />
                {opp.county}
              </Badge>
            )}
            <Badge>{opp.work_mode}</Badge>
            {opp.stipend_amount && opp.stipend_amount > 0 && (
              <Badge variant="success">
                <Banknote className="h-3 w-3 mr-1" />
                {formatCurrency(opp.stipend_amount)}/mo
              </Badge>
            )}
            {opp.duration_months && (
              <Badge>
                <Clock className="h-3 w-3 mr-1" />
                {opp.duration_months} months
              </Badge>
            )}
          </div>
        </div>
        <div className="shrink-0">
          {alreadyApplied ? (
            <Button disabled variant="outline">
              <CheckCircle className="h-4 w-4 text-emerald-600" /> Applied
            </Button>
          ) : (
            <Button onClick={() => setShowApply(true)}>Apply Now</Button>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-3">About this opportunity</h2>
              <div className="prose prose-sm text-slate-600 whitespace-pre-wrap">{opp.description}</div>
              {opp.requirements && (
                <>
                  <h3 className="font-semibold mt-6 mb-2">Requirements</h3>
                  <div className="text-slate-600 whitespace-pre-wrap text-sm">{opp.requirements}</div>
                </>
              )}
              {opp.responsibilities && (
                <>
                  <h3 className="font-semibold mt-6 mb-2">Responsibilities</h3>
                  <div className="text-slate-600 whitespace-pre-wrap text-sm">{opp.responsibilities}</div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Deadline</span>
                <span className="font-medium">{opp.deadline ? formatDate(opp.deadline) : 'Open'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Slots</span>
                <span className="font-medium">{opp.slots}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Applications</span>
                <span className="font-medium">{opp.applications_count}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Industry</span>
                <span className="font-medium">{opp.industry || '—'}</span>
              </div>
            </CardContent>
          </Card>

          {opp.required_skills && opp.required_skills.length > 0 && (
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-sm mb-3">Required skills</h3>
                <div className="flex flex-wrap gap-2">
                  {opp.required_skills.map((s) => (
                    <Badge key={s} variant="primary">
                      {s}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {opp.employer && (
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-sm mb-2">About the employer</h3>
                <p className="text-sm text-slate-600">{opp.employer.description || opp.employer.company_name}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {showApply && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="w-full max-w-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-1">Apply to {opp.title}</h3>
              <p className="text-sm text-slate-500 mb-4">{opp.employer?.company_name}</p>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Cover letter (optional)</label>
              <Textarea
                rows={5}
                placeholder="Tell them why you're a great fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
              <div className="mt-4 flex gap-3 justify-end">
                <Button variant="ghost" onClick={() => setShowApply(false)}>
                  Cancel
                </Button>
                <Button onClick={handleApply} loading={applying}>
                  Submit Application
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
