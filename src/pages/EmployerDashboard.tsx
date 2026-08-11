import { Link } from 'react-router-dom'
import {
  Plus, Users, Briefcase, Eye, TrendingUp, BarChart3
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/authStore'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

const stats = [
  { label: 'Active Listings', value: 5, icon: Briefcase, color: 'from-indigo-500 to-indigo-600' },
  { label: 'Applications', value: 148, icon: Users, color: 'from-purple-500 to-purple-600' },
  { label: 'Profile Views', value: 320, icon: Eye, color: 'from-cyan-500 to-cyan-600' },
  { label: 'Conversion Rate', value: '12%', icon: TrendingUp, color: 'from-emerald-500 to-emerald-600' },
]

const funnelData = [
  { name: 'Applied', value: 148 },
  { name: 'Viewed', value: 95 },
  { name: 'Shortlisted', value: 42 },
  { name: 'Interviewed', value: 18 },
  { name: 'Hired', value: 6 },
]

const listingsData = [
  { name: 'Software Intern', apps: 45 },
  { name: 'Finance Attachment', apps: 38 },
  { name: 'Marketing Intern', apps: 32 },
  { name: 'Data Analyst', apps: 22 },
  { name: 'HR Attachment', apps: 11 },
]

const COLORS = ['#4F46E5', '#7C3AED', '#06B6D4', '#10B981', '#F59E0B']

export function EmployerDashboard() {
  const { employer, user } = useAuthStore()

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {employer?.company_name || user?.full_name || 'Employer'} Dashboard
          </h1>
          <p className="mt-1 text-slate-500">Manage opportunities and discover talent</p>
        </div>
        <Link to="/employer/opportunities/new">
          <Button>
            <Plus className="h-4 w-4" />
            Post Opportunity
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              Applications by Listing
            </h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={listingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="apps" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-slate-900">Hiring Funnel</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={funnelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {funnelData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Active Opportunities</h3>
            <Link to="/employer/opportunities" className="text-sm text-primary font-medium hover:underline">
              Manage all
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {listingsData.map((listing) => (
            <div key={listing.name} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
              <div>
                <p className="font-medium text-slate-900">{listing.name}</p>
                <p className="text-sm text-slate-500">{listing.apps} applications</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="success">Active</Badge>
                <Button size="sm" variant="outline">View Candidates</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
