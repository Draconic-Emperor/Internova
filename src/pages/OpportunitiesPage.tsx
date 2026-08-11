import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MapPin, Filter, X, Banknote, Clock } from 'lucide-react'
import { Input, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { useOpportunities } from '@/hooks/useOpportunities'
import { KENYAN_COUNTIES, INDUSTRIES, OPPORTUNITY_TYPE_LABELS, type OpportunityType } from '@/types'
import { formatCurrency } from '@/lib/utils'

export function OpportunitiesPage() {
  const [search, setSearch] = useState('')
  const [county, setCounty] = useState('')
  const [industry, setIndustry] = useState('')
  const [type, setType] = useState<OpportunityType | ''>('')
  const [paidOnly, setPaidOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const { data: opportunities, loading } = useOpportunities({
    search,
    county,
    industry,
    type,
    paidOnly,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Discover Opportunities</h1>
        <p className="mt-2 text-slate-600">
          Attachments, internships, graduate programmes and entry-level roles across Kenya
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="sm:hidden">
          <Filter className="h-4 w-4" /> Filters
        </Button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <aside className={`space-y-4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <Card>
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">Filters</h3>
                <button className="lg:hidden" onClick={() => setShowFilters(false)}>
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase">County</label>
                <Select value={county} onChange={(e) => setCounty(e.target.value)} className="mt-1">
                  <option value="">All Counties</option>
                  {KENYAN_COUNTIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase">Industry</label>
                <Select value={industry} onChange={(e) => setIndustry(e.target.value)} className="mt-1">
                  <option value="">All Industries</option>
                  {INDUSTRIES.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase">Type</label>
                <Select value={type} onChange={(e) => setType(e.target.value as OpportunityType | '')} className="mt-1">
                  <option value="">All Types</option>
                  {Object.entries(OPPORTUNITY_TYPE_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </Select>
              </div>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={paidOnly}
                  onChange={(e) => setPaidOnly(e.target.checked)}
                  className="rounded border-slate-300 text-primary focus:ring-primary"
                />
                Paid / stipend only
              </label>
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() => {
                  setCounty('')
                  setIndustry('')
                  setType('')
                  setPaidOnly(false)
                  setSearch('')
                }}
              >
                Clear filters
              </Button>
            </CardContent>
          </Card>
        </aside>

        <div className="lg:col-span-3 space-y-4">
          <p className="text-sm text-slate-500">
            {loading ? 'Loading…' : `${opportunities.length} opportunities found`}
          </p>

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-28 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          )}

          {!loading &&
            opportunities.map((opp, i) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Card className="hover:border-indigo-200 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {(opp.employer?.company_name || 'CO').slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link to={`/opportunities/${opp.id}`} className="font-semibold text-slate-900 hover:text-primary">
                          {opp.title}
                        </Link>
                        <p className="text-sm text-slate-500">{opp.employer?.company_name}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <Badge variant="primary">{OPPORTUNITY_TYPE_LABELS[opp.opportunity_type]}</Badge>
                          {opp.county && (
                            <Badge>
                              <MapPin className="h-3 w-3 mr-1" />
                              {opp.county}
                            </Badge>
                          )}
                          <Badge>{opp.work_mode}</Badge>
                          {opp.stipend_amount && opp.stipend_amount > 0 && (
                            <Badge variant="success">
                              <Banknote className="h-3 w-3 mr-1" />
                              {formatCurrency(opp.stipend_amount)}/mo
                            </Badge>
                          )}
                          {opp.duration_months && (
                            <Badge>
                              <Clock className="h-3 w-3 mr-1" />
                              {opp.duration_months} months
                            </Badge>
                          )}
                        </div>
                      </div>
                      <Link to={`/opportunities/${opp.id}`}>
                        <Button size="sm">View & Apply</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

          {!loading && opportunities.length === 0 && (
            <div className="text-center py-16 text-slate-500">
              <p className="text-lg font-medium">No opportunities match your filters</p>
              <p className="mt-1 text-sm">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}