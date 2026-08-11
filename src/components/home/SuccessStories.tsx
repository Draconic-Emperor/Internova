import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

const stories = [
  {
    name: 'Amina Hassan',
    role: 'Software Engineer at Safaricom',
    institution: 'University of Nairobi',
    quote: 'Internova helped me land my dream attachment at Safaricom. The match score was spot on and the application process was seamless.',
    avatar: 'AH',
  },
  {
    name: 'James Ochieng',
    role: 'Graduate Trainee at KCB',
    institution: 'JKUAT',
    quote: 'As a TVET graduate I struggled to find opportunities. Internova connected me with employers who value practical skills.',
    avatar: 'JO',
  },
  {
    name: 'Grace Wanjiku',
    role: 'HR Manager, Equity Bank',
    institution: 'Employer',
    quote: 'We hire 80% of our interns through Internova. The quality of candidates and the ranking system saves us weeks of screening.',
    avatar: 'GW',
  },
]

export function SuccessStories() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Success Stories</h2>
          <p className="mt-2 text-slate-600">Real people. Real careers launched through Internova.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <Quote className="h-8 w-8 text-indigo-200 mb-4" />
                  <p className="text-slate-600 leading-relaxed mb-6">"{story.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                      {story.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{story.name}</p>
                      <p className="text-sm text-slate-500">{story.role}</p>
                      <p className="text-xs text-slate-400">{story.institution}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
