import { Loader2, CheckCircle2, Upload, Sparkles } from "lucide-react"

interface ProgressIndicatorProps {
  status: "uploading" | "processing" | "completed"
  progress: number
}

export const ProgressIndicator = ({ status, progress }: ProgressIndicatorProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case "uploading":
        return {
          icon: <Loader2 className="h-3.5 w-3.5 animate-spin" />,
          text: "Uploading video",
          color: "bg-neutral-900",
          width: `${progress}%`
        }
      case "processing":
        return {
          icon: <Sparkles className="h-3.5 w-3.5 animate-pulse" />,
          text: "AI generating content",
          color: "bg-blue-500 animate-pulse",
          width: "100%"
        }
      case "completed":
        return {
          icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
          text: "Content ready",
          color: "bg-emerald-500",
          width: "100%"
        }
    }
  }

  const config = getStatusConfig()

  return (
    <div className="space-y-2.5">
      <div className="flex justify-between text-xs font-medium text-neutral-700">
        <span className="flex items-center gap-1.5">
          {config.icon}
          {config.text}
        </span>
        <span>{status === "uploading" ? `${progress}%` : "100%"}</span>
      </div>
      <div className="h-2.5 w-full bg-neutral-100 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-300 ease-out ${config.color}`}
          style={{ width: config.width }} 
        />
      </div>
    </div>
  )
}
