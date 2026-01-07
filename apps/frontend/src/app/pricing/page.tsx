import { Navbar } from '@/components/common/Navbar'
import { bodoni } from '@/app/fonts/fonts'
import { PricingCards } from '@/components/pricing/PricingCards'
import { PricingFAQ } from '@/components/pricing/PricingFAQ'

export default function PricingPage() {
  return (
    <div className={`min-h-screen bg-linear-to-br from-stone-50 via-neutral-50 to-zinc-50 ${bodoni.className}`}>
      <Navbar />
      
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] bg-size-[32px_32px] pointer-events-none" />
      
      <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="mb-16 text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
              Simple, Transparent Pricing
            </h1>
            <div className="flex justify-center">
              <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
            </div>
            <p className="text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Choose the plan that fits your content creation needs. Start free, upgrade anytime.
            </p>
          </div>

          {/* Pricing Cards */}
          <PricingCards />

          {/* FAQ Section */}
          <PricingFAQ />
          
        </div>
      </div>
    </div>
  )
}
