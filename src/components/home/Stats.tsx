import { motion } from 'framer-motion'
import { Users, Building2, Award, GraduationCap } from 'lucide-react'

const stats = [
  { label: 'Students Registered', value: '12,400+', icon: Users, color: 'from-indigo-500 to-indigo-600' },
  { label: 'Companies Hiring', value: '850+', icon: Building2, color: 'from-purple-500 to-purple-600' },
  { label: 'Placements Made', value: '6,200+', icon: Award, color: 'from-cyan-500 to-cyan-600' },
  { label: 'Institutions Connected', value: '120+', icon: GraduationCap, color: 'from-emerald-500 to-emerald-600' },
]

export function Stats() {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} mb-4`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
