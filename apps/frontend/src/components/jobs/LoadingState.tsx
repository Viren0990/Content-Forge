import { Card, CardContent } from '@repo/ui/components/ui/card'
import { Loader2, Sparkles } from 'lucide-react'

interface LoadingStateProps {
  jobId: string
}

export const LoadingState = ({ jobId }: LoadingStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="bg-white/95 shadow-2xl shadow-zinc-900/15 border-stone-200/80 backdrop-blur-sm max-w-md w-full">
        <CardContent className="p-12 text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse" />
              <div className="relative p-5 bg-white rounded-full shadow-lg">
                <Sparkles className="h-10 w-10 text-blue-600 animate-pulse" />
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-neutral-900">
              Creating Your Content
            </h2>
            <p className="text-sm text-neutral-600">
              Our AI is analyzing your video and generating posts
            </p>
          </div>

          <div className="pt-4">
            <div className="flex items-center justify-center gap-2 text-xs text-neutral-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>This usually takes 1-2 minutes</span>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-200/60">
            <p className="text-xs text-neutral-500 font-mono">
              Job ID: {jobId.slice(0, 8)}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
