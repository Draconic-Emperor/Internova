import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Building2, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-cyan-50/30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 mb-6">
              <Sparkles className="h-4 w-4" />
              Kenya's #1 Career Launch Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Launch Your Career{' '}
              <span className="gradient-text">Before Graduation</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Find attachments, internships, graduate trainee opportunities and future careers across Kenya. Connecting students, TVET trainees, and employers.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/opportunities">
                <Button size="lg" className="w-full sm:w-auto">
                  <Search className="h-5 w-5" />
                  Find Opportunities
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register?role=employer">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Building2 className="h-5 w-5" />
                  Hire Talent
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p>
                <span className="font-semibold text-slate-700">12,000+</span> students already launched
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 shadow-2xl shadow-indigo-500/10 p-8">
              <div className="space-y-4">
                {[
                  { company: 'Safaricom', role: 'Software Engineering Intern', match: 94, type: 'Internship' },
                  { company: 'KCB Bank', role: 'Graduate Trainee – Finance', match: 88, type: 'Graduate Trainee' },
                  { company: 'Equity Bank', role: 'Industrial Attachment', match: 91, type: 'Attachment' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm border border-slate-100"
                  >
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                      {item.company.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{item.role}</p>
                      <p className="text-sm text-slate-500">{item.company} · {item.type}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        {item.match}% Match
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-cyan-400/20 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-purple-400/20 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
