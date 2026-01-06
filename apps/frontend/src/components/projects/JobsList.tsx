import { JobCard } from './JobCard'

interface Job {
  id: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  createdAt: string
  originalName?: string
}

interface JobsListProps {
  jobs: Job[]
}

export const JobsList = ({ jobs }: JobsListProps) => {
  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
