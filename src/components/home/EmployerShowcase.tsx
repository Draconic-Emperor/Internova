import { motion } from 'framer-motion'

const employers = [
  'Safaricom', 'KCB Bank', 'Equity', 'Kenya Power', 'Nation Media',
  'Britam', 'NCBA', 'Absa', 'Co-op Bank', 'Jumia', 'Twiga Foods', 'M-KOPA'
]

export function EmployerShowcase() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-slate-500 mb-8 uppercase tracking-wider">
          Trusted by leading Kenyan employers
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
          {employers.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-lg font-bold text-slate-300 hover:text-slate-500 transition-colors cursor-default"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
