import { Card, CardContent } from '@repo/ui/components/ui/card'
import { Button } from '@repo/ui/components/ui/button'
import { Sparkles } from 'lucide-react'
import Link from 'next/link'

export const EmptyState = () => {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Card className="bg-white/95 shadow-2xl shadow-zinc-900/15 border-stone-200/80 backdrop-blur-sm max-w-xl w-full">
        <CardContent className="p-12 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-px bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
          </div>
          
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold text-neutral-900 tracking-tight">
              No Projects Yet
            </h2>
            <p className="text-base text-neutral-600 max-w-md mx-auto leading-relaxed">
              Begin your content creation journey by uploading your first video
            </p>
          </div>

          <div className="pt-6">
            <Link href="/dashboard">
              <Button className="h-11 px-8 bg-neutral-900 hover:bg-neutral-800 text-white font-medium transition-all duration-200 shadow-lg shadow-neutral-900/25 hover:shadow-xl hover:shadow-neutral-900/35">
                Create First Job
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
