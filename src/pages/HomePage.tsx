import { Hero } from '@/components/home/Hero'
import { Stats } from '@/components/home/Stats'
import { FeaturedOpportunities } from '@/components/home/FeaturedOpportunities'
import { EmployerShowcase } from '@/components/home/EmployerShowcase'
import { SuccessStories } from '@/components/home/SuccessStories'

export function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedOpportunities />
      <EmployerShowcase />
      <SuccessStories />
    </>
  )
}
