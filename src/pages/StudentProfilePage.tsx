import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useAuthStore } from '@/stores/authStore'
import { updateStudent, updateProfile, listSkills, setStudentSkills } from '@/services/profiles'
import { KENYAN_COUNTIES } from '@/types'
import { isSupabaseConfigured } from '@/lib/supabase'
import toast from 'react-hot-toast'

export function StudentProfilePage() {
  const { user, student, fetchProfile, setStudent } = useAuthStore()
  const [saving, setSaving] = useState(false)
  const [allSkills, setAllSkills] = useState<{ id: string; name: string }[]>([])
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([])

  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    county: user?.county || '',
    course: student?.course || '',
    year_of_study: student?.year_of_study?.toString() || '',
    graduation_year: student?.graduation_year?.toString() || '',
    bio: student?.bio || '',
    github_url: student?.github_url || '',
    linkedin_url: student?.linkedin_url || '',
    portfolio_url: student?.portfolio_url || '',
  })

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        full_name: user.full_name || '',
        phone: user.phone || '',
        county: user.county || '',
      }))
    }
    if (student) {
      setForm((f) => ({
        ...f,
        course: student.course || '',
        year_of_study: student.year_of_study?.toString() || '',
        graduation_year: student.graduation_year?.toString() || '',
        bio: student.bio || '',
        github_url: student.github_url || '',
        linkedin_url: student.linkedin_url || '',
        portfolio_url: student.portfolio_url || '',
      }))
      setSelectedSkillIds(student.skills?.map((s) => s.skill_id) || [])
    }
  }, [user, student])

  useEffect(() => {
    if (isSupabaseConfigured) {
      listSkills().then(({ data }) => setAllSkills(data))
    } else {
      setAllSkills([
        { id: '1', name: 'JavaScript' },
        { id: '2', name: 'TypeScript' },
        { id: '3', name: 'React' },
        { id: '4', name: 'Python' },
        { id: '5', name: 'SQL' },
        { id: '6', name: 'Communication' },
      ])
    }
  }, [])

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    try {
      if (!isSupabaseConfigured) {
        toast.success('Demo mode: profile saved locally')
        setSaving(false)
        return
      }
      await updateProfile(user.id, {
        full_name: form.full_name,
        phone: form.phone || undefined,
        county: form.county || undefined,
      })
      const { data, error } = await updateStudent(user.id, {
        course: form.course || undefined,
        year_of_study: form.year_of_study ? Number(form.year_of_study) : undefined,
        graduation_year: form.graduation_year ? Number(form.graduation_year) : undefined,
        bio: form.bio || undefined,
        github_url: form.github_url || undefined,
        linkedin_url: form.linkedin_url || undefined,
        portfolio_url: form.portfolio_url || undefined,
      })
      if (error) throw error
      await setStudentSkills(user.id, selectedSkillIds)
      if (data) setStudent(data)
      await fetchProfile(user.id)
      toast.success('Profile updated')
    } catch (e: any) {
      toast.error(e.message || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }

  const toggleSkill = (id: string) => {
    setSelectedSkillIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const completion = student?.profile_completion ?? 0

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="text-slate-500 mt-1">Complete your profile to improve match scores</p>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Profile completion</span>
            <span className="font-semibold text-primary">{completion}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${completion}%` }} />
          </div>
        </div>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <h2 className="font-semibold">Basic info</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Full name</label>
            <Input className="mt-1" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Phone</label>
              <Input className="mt-1" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium">County</label>
              <Select className="mt-1" value={form.county} onChange={(e) => setForm({ ...form, county: e.target.value })}>
                <option value="">Select county</option>
                {KENYAN_COUNTIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Bio</label>
            <Textarea className="mt-1" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Short intro about you..." />
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <h2 className="font-semibold">Education</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Course / Programme</label>
            <Input className="mt-1" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} placeholder="e.g. BSc Computer Science" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Year of study</label>
              <Select className="mt-1" value={form.year_of_study} onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}>
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, 6].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Graduation year</label>
              <Input className="mt-1" type="number" value={form.graduation_year} onChange={(e) => setForm({ ...form, graduation_year: e.target.value })} placeholder="2027" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <h2 className="font-semibold">Skills</h2>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((s) => (
              <button key={s.id} type="button" onClick={() => toggleSkill(s.id)}>
                <Badge variant={selectedSkillIds.includes(s.id) ? 'primary' : 'default'} className="cursor-pointer">
                  {s.name}
                </Badge>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <h2 className="font-semibold">Links</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">LinkedIn</label>
            <Input className="mt-1" value={form.linkedin_url} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} placeholder="https://linkedin.com/in/..." />
          </div>
          <div>
            <label className="text-sm font-medium">GitHub</label>
            <Input className="mt-1" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} placeholder="https://github.com/..." />
          </div>
          <div>
            <label className="text-sm font-medium">Portfolio</label>
            <Input className="mt-1" value={form.portfolio_url} onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })} placeholder="https://..." />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} loading={saving} className="w-full sm:w-auto">
        Save Profile
      </Button>
    </div>
  )
}
