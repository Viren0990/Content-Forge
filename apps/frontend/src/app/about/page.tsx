import { Navbar } from '@/components/common/Navbar'
import { bodoni } from '@/app/fonts/fonts'
import { Hero } from '@/components/about/Hero'
import { Mission } from '@/components/about/Mission'
import { HowItWorks } from '@/components/about/HowItWorks'
import { Values } from '@/components/about/Values'
import { Cta } from '@/components/about/CTA'

export default function AboutPage() {
  return (
    <div className={`min-h-screen bg-linear-to-br from-stone-50 via-neutral-50 to-zinc-50 ${bodoni.className}`}>
      <Navbar />
      
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] bg-size-[32px_32px] pointer-events-none" />
      
      <div className="relative">
        <Hero />
        <Mission />
        <HowItWorks />
        <Values />
        <Cta />
      </div>
    </div>
  )
}
