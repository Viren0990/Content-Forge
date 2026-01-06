export type Status = "idle" | "uploading" | "processing" | "completed" | "error"

export interface JobResult {
  linkedInPost: string
  twitterThread: string
  blogPost: string
}

export interface Job {
  id: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  linkedInPost?: string
  twitterThread?: string
  blogPost?: string
  createdAt: string
  originalName?: string
}