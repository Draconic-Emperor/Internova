import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Clock, Banknote, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { OPPORTUNITY_TYPE_LABELS, type OpportunityType } from '@/types'

const featured = [
  {
    id: '1',
    title: 'Software Engineering Intern',
    company: 'Safaricom PLC',
    county: 'Nairobi',
    type: 'internship' as OpportunityType,
    duration: '3 months',
    stipend: 25000,
    work_mode: 'hybrid',
    match: 94,
  },
  {
    id: '2',
    title: 'Industrial Attachment – Accounting',
    company: 'KCB Bank Group',
    county: 'Mombasa',
    type: 'attachment' as OpportunityType,
    duration: '3 months',
    stipend: 15000,
    work_mode: 'onsite',
    match: 89,
  },
  {
    id: '3',
    title: 'Graduate Trainee Programme',
    company: 'Equity Group',
    county: 'Nairobi',
    type: 'graduate_trainee' as OpportunityType,
    duration: '12 months',
    stipend: 40000,
    work_mode: 'onsite',
    match: 91,
  },
  {
    id: '4',
    title: 'Electrical Engineering Apprentice',
    company: 'Kenya Power',
    county: 'Nakuru',
    type: 'apprenticeship' as OpportunityType,
    duration: '6 months',
    stipend: 18000,
    work_mode: 'onsite',
    match: 87,
  },
]

export function FeaturedOpportunities() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Featured Opportunities</h2>
            <p className="mt-2 text-slate-600">Hand-picked openings from top Kenyan employers</p>
          </div>
          <Link to="/opportunities" className="hidden sm:block">
            <Button variant="ghost">
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((opp, i) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full hover:border-indigo-200 transition-colors group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                      {opp.company.slice(0, 2)}
                    </div>
                    <Badge variant="success">{opp.match}% Match</Badge>
                  </div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-primary transition-colors line-clamp-2">
                    {opp.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{opp.company}</p>
                  <div className="mt-4 space-y-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> {opp.county}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {opp.duration}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Banknote className="h-3.5 w-3.5" /> KES {opp.stipend.toLocaleString()}/mo
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="primary">{OPPORTUNITY_TYPE_LABELS[opp.type]}</Badge>
                    <Badge>{opp.work_mode}</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/opportunities">
            <Button variant="outline">View all opportunities</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
