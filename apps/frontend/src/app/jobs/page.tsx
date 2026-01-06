import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Navbar } from '@/components/common/Navbar'
import { bodoni } from '@/app/fonts/fonts'
import { JobsList } from '@/components/projects/JobsList'
import { EmptyState } from '@/components/projects/EmptyState'
import { ErrorState } from '@/components/jobs/ErrorState'
import { Job } from '@/lib/validations/common'

export default async function ProjectsPage() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session')

  if (!sessionToken) {
    redirect('/auth/signin')
  }

  let jobs: Job[] | null = null
  let error: string | null = null

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/jobs`,
      {
        headers: {
          Cookie: `session=${sessionToken.value}`
        },
        cache: 'no-store'
      }
    )

    if (response.ok) {
      const allJobs = await response.json()
      // Filter to only show completed jobs
      jobs = allJobs.filter((job: Job) => job.status === 'COMPLETED')
    } else if (response.status === 404) {
      jobs = []
    } else if (response.status === 401) {
      redirect('/auth/signin')
    } else {
      error = "Failed to load projects"
    }
  } catch (err) {
    console.error("Server Error fetching jobs:", err)
    error = "Server error occurred"
  }

  return (
    <div className={`min-h-screen bg-linear-to-br from-stone-50 via-neutral-50 to-zinc-50 ${bodoni.className}`}>
      <Navbar />
      
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] bg-size-[32px_32px] pointer-events-none" />
      
      <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-12 text-center space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
              Your Projects
            </h1>
            <div className="flex justify-center">
              <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
            </div>
            <p className="text-base text-neutral-600 max-w-xl mx-auto">
              View and manage all your completed content
            </p>
          </div>

          {/* Content */}
          {error ? (
            <ErrorState error={error} />
          ) : jobs && jobs.length > 0 ? (
            <JobsList jobs={jobs} />
          ) : (
            <EmptyState />
          )}
          
        </div>
      </div>
    </div>
  )
}
