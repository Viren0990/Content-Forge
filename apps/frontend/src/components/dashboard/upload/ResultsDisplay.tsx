import { PlatformCard } from "./PlatformCard"
import { Linkedin, Twitter, FileText } from "lucide-react"

interface ResultsDisplayProps {
  results: {
    linkedInPost: string
    twitterThread: string
    blogPost: string
  }
}

export const ResultsDisplay = ({ results }: ResultsDisplayProps) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Section Header */}
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Generated Content
        </h3>
        <div className="flex justify-center">
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-neutral-400 to-transparent" />
        </div>
        <p className="text-sm text-neutral-600">
          Copy and customize for your platforms
        </p>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 gap-6">
        <PlatformCard
          platform="linkedin"
          icon={<Linkedin className="w-5 h-5" />}
          title="LinkedIn Post"
          content={results.linkedInPost}
          borderColor="border-l-[#0077b5]"
          iconColor="text-[#0077b5]"
        />

        <PlatformCard
          platform="twitter"
          icon={<Twitter className="w-5 h-5" />}
          title="Twitter Thread"
          content={results.twitterThread}
          borderColor="border-l-neutral-900"
          iconColor="text-neutral-900"
        />

        <PlatformCard
          platform="blog"
          icon={<FileText className="w-5 h-5" />}
          title="Blog Article"
          content={results.blogPost}
          borderColor="border-l-orange-500"
          iconColor="text-orange-600"
          isMarkdown
        />
      </div>
    </div>
  )
}
