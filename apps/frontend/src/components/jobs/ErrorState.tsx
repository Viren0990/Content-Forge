import { Card, CardContent } from '@repo/ui/components/ui/card'
import { Button } from '@repo/ui/components/ui/button'
import { AlertCircle } from 'lucide-react'
import Link from 'next/link'

interface ErrorStateProps {
  error: string
}

export const ErrorState = ({ error }: ErrorStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="bg-white/95 shadow-2xl shadow-zinc-900/15 border-stone-200/80 backdrop-blur-sm max-w-md w-full">
        <CardContent className="p-12 text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-5 bg-red-50 rounded-full">
              <AlertCircle className="h-10 w-10 text-red-600" />
            </div>
          </div>
          
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-neutral-900">
              Unable to Load Content
            </h2>
            <p className="text-sm text-neutral-600">
              {error}
            </p>
          </div>

          <div className="pt-4 space-y-3">
            <Link href="/dashboard">
              <Button className="w-full h-11 bg-neutral-900 hover:bg-neutral-800 text-white font-medium transition-all duration-200 shadow-lg shadow-neutral-900/25">
                Return to Dashboard
              </Button>
            </Link>
            
            <Button 
              variant="ghost" 
              className="w-full h-11 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
              onClick={() => globalThis.location.reload()}
            >
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
