import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Navbar } from '@/components/common/Navbar'
import { bodoni } from '@/app/fonts/fonts'
import { JobHeader } from '@/components/jobs/JobHeader'
import { JobContent } from '@/components/jobs/JobContent'
import { LoadingState } from '@/components/jobs/LoadingState'
import { ErrorState } from '@/components/jobs/ErrorState'

interface Job {
  id: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  linkedInPost?: string
  twitterThread?: string
  blogPost?: string
  createdAt: string
  originalName?: string
}

export default async function JobResultsPage({ 
  params 
}: { 
  readonly params: Promise<{ id: string }> 
}) {
  const { id } = await params
  
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session')

  if (!sessionToken) {
    redirect('/auth/signin')
  }

  let job: Job | null = null
  let error: string | null = null

  try {
    // 1. Use native fetch instead of Axios
    // Next.js extends this with caching capabilities automatically
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/jobs/${id}`, {
      headers: {
        Cookie: `session=${sessionToken.value}`
      },
      // 'no-store' ensures we get fresh status updates (PENDING -> COMPLETED)
      // otherwise Next.js might cache the "PENDING" state forever.
      cache: 'no-store', 
    })

    // 2. Handle Status Codes
    if (res.ok) { // Status 200-299
      job = await res.json()
    } else if (res.status === 404) {
      error = "Job not found"
    } else if (res.status === 401) {
      redirect('/auth/signin')
    } else {
      error = "Failed to load job data"
    }

  } catch (err) {
    console.error("Server Error fetching job:", err)
    error = "Server error occurred"
  }

  return (
    <div className={`min-h-screen bg-linear-to-br from-stone-50 via-neutral-50 to-zinc-50 ${bodoni.className}`}>
      <Navbar />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] bg-size-[32px_32px] pointer-events-none" />
      
      <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {error ? (
            <ErrorState error={error} />
          ) : job?.status === 'PROCESSING' || job?.status === 'PENDING' ? (
            <LoadingState jobId={id} />
          ) : job?.status === 'COMPLETED' ? (
            <>
              <JobHeader 
                originalName={job.originalName || 'Untitled Video'} 
                createdAt={job.createdAt} 
              />
              <JobContent 
                linkedInPost={job.linkedInPost || ''}
                twitterThread={job.twitterThread || ''}
                blogPost={job.blogPost || ''}
              />
            </>
          ) : (
            <ErrorState error="Invalid job status" />
          )}
        </div>
      </div>
    </div>
  )
}