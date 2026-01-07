import { Button } from '@repo/ui/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export const Cta = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-neutral-900 rounded-2xl p-12 md:p-16 text-center space-y-8 shadow-2xl shadow-neutral-900/30 relative overflow-hidden">
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          
          <div className="relative space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Ready to Transform Your Content?
            </h2>
            <p className="text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
              Join thousands of creators who are saving time and amplifying their reach with AI-powered content generation.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/auth/signup">
                <Button className="h-12 px-8 bg-white hover:bg-neutral-100 text-neutral-900 font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                  Start Free Today
                  
                </Button>
              </Link>
              
              <Link href="/pricing">
                <Button 
                  variant="outline" 
                  className="h-12 px-8 bg-transparent hover:bg-white/10 text-white border-2 border-white/20 hover:border-white/40 font-medium transition-all duration-200"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
