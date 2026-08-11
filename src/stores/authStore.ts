import { create } from 'zustand'
import type { Profile, Student, Employer } from '@/types'
import { supabase } from '@/lib/supabase'

interface AuthState {
  user: Profile | null
  student: Student | null
  employer: Employer | null
  loading: boolean
  setUser: (user: Profile | null) => void
  setStudent: (student: Student | null) => void
  setEmployer: (employer: Employer | null) => void
  setLoading: (loading: boolean) => void
  signOut: () => Promise<void>
  fetchProfile: (userId: string) => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  student: null,
  employer: null,
  loading: true,
  setUser: (user) => set({ user }),
  setStudent: (student) => set({ student }),
  setEmployer: (employer) => set({ employer }),
  setLoading: (loading) => set({ loading }),
  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null, student: null, employer: null })
  },
  fetchProfile: async (userId: string) => {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (!profile) {
      set({ loading: false })
      return
    }
    set({ user: profile })
    if (profile.role === 'student') {
      const { data: student } = await supabase
        .from('students')
        .select('*, institution:institutions(*), skills:student_skills(*, skill:skills(*)), certifications(*), projects(*), badges:student_badges(*, badge:badges(*))')
        .eq('id', userId)
        .single()
      set({ student: student || null })
    } else if (profile.role === 'employer') {
      const { data: employer } = await supabase
        .from('employers')
        .select('*')
        .eq('id', userId)
        .single()
      set({ employer: employer || null })
    }
    set({ loading: false })
  },
}))
