import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  User, FileText, Briefcase, TrendingUp, Award, Target,
  CheckCircle, Clock, Eye, Star
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/authStore'

const applicationStats = [
  { label: 'Submitted', count: 12, icon: FileText, color: 'text-blue-600 bg-blue-50' },
  { label: 'Viewed', count: 8, icon: Eye, color: 'text-purple-600 bg-purple-50' },
  { label: 'Shortlisted', count: 4, icon: Star, color: 'text-amber-600 bg-amber-50' },
  { label: 'Interviews', count: 2, icon: Clock, color: 'text-cyan-600 bg-cyan-50' },
]

const recentApps = [
  { company: 'Safaricom', role: 'Software Engineering Intern', status: 'interview', date: '2 days ago' },
  { company: 'KCB Bank', role: 'Attachment – Finance', status: 'shortlisted', date: '5 days ago' },
  { company: 'Equity', role: 'Graduate Trainee', status: 'viewed', date: '1 week ago' },
]

const statusColors: Record<string, 'primary' | 'success' | 'warning' | 'accent' | 'default'> = {
  submitted: 'default',
  viewed: 'primary',
  shortlisted: 'warning',
  interview: 'accent',
  accepted: 'success',
  rejected: 'default',
}

const recommendedSkills = ['TypeScript', 'React Native', 'SQL', 'Communication', 'Agile']

export function StudentDashboard() {
  const { user, student } = useAuthStore()
  const completion = student?.profile_completion ?? 45

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.full_name?.split(' ')[0] || 'Student'} 👋
        </h1>
        <p className="mt-1 text-slate-500">Here's your career launch progress</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile completion */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Profile Completion</h3>
                <span className="text-sm font-bold text-primary">{completion}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  initial={{ width: 0 }}
                  animate={{ width: `${completion}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
              {completion < 100 && (
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-sm text-slate-500">Complete your profile to unlock better matches</p>
                  <Link to="/student/profile">
                    <Button size="sm" variant="outline">Complete Profile</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Application stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {applicationStats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4 text-center">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.color} mb-2`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.count}</p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent applications */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">Recent Applications</h3>
                <Link to="/student/applications" className="text-sm text-primary font-medium hover:underline">
                  View all
                </Link>
              </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {recentApps.map((app) => (
                <div key={app.role} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="font-medium text-slate-900">{app.role}</p>
                    <p className="text-sm text-slate-500">{app.company} · {app.date}</p>
                  </div>
                  <Badge variant={statusColors[app.status] || 'default'}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Career match tip */}
          <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <Target className="h-8 w-8 mb-3 opacity-80" />
              <h3 className="font-semibold text-lg">Career Match Score</h3>
              <p className="mt-2 text-sm text-indigo-100">
                Your profile matches 94% with Safaricom's Software Engineering Internship. Apply now!
              </p>
              <Link to="/opportunities">
                <Button size="sm" className="mt-4 bg-white text-indigo-600 hover:bg-indigo-50">
                  View Match
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Skill gaps */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Recommended Skills
              </h3>
            </CardHeader>
            <CardContent className="pt-2">
              <p className="text-sm text-slate-500 mb-3">Based on industry demand in Kenya</p>
              <div className="flex flex-wrap gap-2">
                {recommendedSkills.map((skill) => (
                  <Badge key={skill} variant="primary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Badges */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-500" />
                Your Badges
              </h3>
            </CardHeader>
            <CardContent className="pt-2 space-y-2">
              <div className="flex items-center gap-3 py-2">
                <div className="h-9 w-9 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Complete Profile</p>
                  <p className="text-xs text-slate-400">In progress</p>
                </div>
              </div>
              <div className="flex items-center gap-3 py-2">
                <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">First Application</p>
                  <p className="text-xs text-slate-400">Earned</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}