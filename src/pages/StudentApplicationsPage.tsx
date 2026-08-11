import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { listStudentApplications } from '@/services/applications'
import { useAuthStore } from '@/stores/authStore'
import { OPPORTUNITY_TYPE_LABELS, type Application, type ApplicationStatus } from '@/types'
import { formatRelativeTime } from '@/lib/utils'
import { isSupabaseConfigured } from '@/lib/supabase'

const statusVariant: Record<ApplicationStatus, 'default' | 'primary' | 'success' | 'warning' | 'accent' | 'danger'> = {
  submitted: 'default',
  viewed: 'primary',
  shortlisted: 'warning',
  interview: 'accent',
  accepted: 'success',
  rejected: 'danger',
  withdrawn: 'default',
}

export function StudentApplicationsPage() {
  const { user } = useAuthStore()
  const [apps, setApps] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    ;(async () => {
      setLoading(true)
      if (isSupabaseConfigured) {
        const { data } = await listStudentApplications(user.id)
        setApps(data)
      } else {
        setApps([
          {
            id: '1',
            opportunity_id: '1',
            student_id: user.id,
            status: 'interview',
            match_score: 94,
            applied_at: new Date(Date.now() - 2 * 86400000).toISOString(),
            updated_at: new Date().toISOString(),
            opportunity: {
              id: '1',
              employer_id: '',
              title: 'Software Engineering Intern',
              description: '',
              opportunity_type: 'internship',
              currency: 'KES',
              payment_status: 'stipend',
              slots: 5,
              applications_count: 0,
              views_count: 0,
              is_active: true,
              is_featured: false,
              work_mode: 'hybrid',
              created_at: '',
              updated_at: '',
              employer: { id: '', company_name: 'Safaricom PLC', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' },
            },
          },
          {
            id: '2',
            opportunity_id: '2',
            student_id: user.id,
            status: 'shortlisted',
            match_score: 88,
            applied_at: new Date(Date.now() - 5 * 86400000).toISOString(),
            updated_at: new Date().toISOString(),
            opportunity: {
              id: '2',
              employer_id: '',
              title: 'Industrial Attachment – Accounting',
              description: '',
              opportunity_type: 'attachment',
              currency: 'KES',
              payment_status: 'stipend',
              slots: 3,
              applications_count: 0,
              views_count: 0,
              is_active: true,
              is_featured: false,
              work_mode: 'onsite',
              created_at: '',
              updated_at: '',
              employer: { id: '', company_name: 'KCB Bank', is_verified: true, verification_status: 'verified', created_at: '', updated_at: '' },
            },
          },
        ])
      }
      setLoading(false)
    })()
  }, [user])

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Applications</h1>
          <p className="text-slate-500 mt-1">Track every application from submitted to offer</p>
        </div>
        <Link to="/opportunities">
          <Button size="sm">Find more</Button>
        </Link>
      </div>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      )}

      {!loading && apps.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-slate-600 mb-4">You haven't applied to any opportunities yet.</p>
            <Link to="/opportunities">
              <Button>Browse opportunities</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {apps.map((app) => (
          <Card key={app.id}>
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <Link
                    to={`/opportunities/${app.opportunity_id}`}
                    className="font-semibold text-slate-900 hover:text-primary"
                  >
                    {app.opportunity?.title}
                  </Link>
                  <p className="text-sm text-slate-500">
                    {app.opportunity?.employer?.company_name} ·{' '}
                    {app.opportunity && OPPORTUNITY_TYPE_LABELS[app.opportunity.opportunity_type]} ·{' '}
                    {formatRelativeTime(app.applied_at)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {app.match_score != null && <Badge variant="success">{app.match_score}% match</Badge>}
                  <Badge variant={statusVariant[app.status]}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
