import { UploadCloud, FileVideo, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@repo/ui/components/ui/button"
import { Card, CardContent } from "@repo/ui/components/ui/card"
import { ProgressIndicator } from "./ProgressIndicator"

interface UploadCardProps {
  file: File | null
  status: "idle" | "uploading" | "processing" | "completed" | "error"
  progress: number
  errorMessage: string
  onFileChange: (file: File) => void
  onUpload: () => void
  onReset: () => void
}

export const UploadCard = ({
  file,
  status,
  progress,
  errorMessage,
  onFileChange,
  onUpload,
  onReset,
}: UploadCardProps) => {
  const isProcessing = status === "uploading" || status === "processing"
  const isCompleted = status === "completed"
  const canUpload = file && !isProcessing && !isCompleted

  return (
    <Card className="bg-white/95 shadow-2xl shadow-zinc-900/15 border-stone-200/80 backdrop-blur-sm">
      <CardContent className="p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
            {isCompleted ? "Upload Complete" : "Upload Your Content"}
          </h2>
          <p className="text-sm text-neutral-600">
            {isCompleted 
              ? "Your AI-generated content is ready below" 
              : "Transform your video into engaging social media posts"
            }
          </p>
        </div>

        {/* Drop Zone */}
        {!isCompleted && (
          <div className={`relative border-2 border-dashed rounded-lg p-12 transition-all duration-200 text-center cursor-pointer
            ${status === "error" 
              ? "border-red-300 bg-red-50/50" 
              : file
                ? "border-neutral-400 bg-neutral-50"
                : "border-stone-300/80 hover:border-neutral-400 bg-stone-50/50 hover:bg-neutral-50"
            }`}>
            
            <input 
              type="file" 
              accept="video/*" 
              onChange={(e) => e.target.files?.[0] && onFileChange(e.target.files[0])}
              disabled={isProcessing}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
            
            <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none">
              <div className={`p-4 rounded-full transition-colors ${
                file 
                  ? "bg-neutral-900 shadow-lg shadow-neutral-900/20" 
                  : "bg-white shadow-md"
              }`}>
                {file 
                  ? <FileVideo className="h-8 w-8 text-white" /> 
                  : <UploadCloud className="h-8 w-8 text-neutral-600" />
                }
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-medium text-neutral-900">
                  {file ? file.name : "Drop your video here or click to browse"}
                </p>
                <p className="text-xs text-neutral-500">
                  MP4, MOV, AVI • Maximum 1GB
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {status === "error" && (
          <div className="flex items-center gap-2.5 text-sm text-red-700 bg-red-50 p-3.5 rounded-lg border border-red-200">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Progress Indicator */}
        {(status === "uploading" || status === "processing" || status === "completed") && (
          <ProgressIndicator status={status} progress={progress} />
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          {isCompleted ? (
            <Button 
              onClick={onReset}
              variant="outline"
              className="w-full h-11 border-stone-300/80 hover:bg-neutral-50"
            >
              Upload Another Video
            </Button>
          ) : (
            <Button 
              onClick={onUpload} 
              disabled={!canUpload}
              className="w-full h-11 bg-neutral-900 hover:bg-neutral-800 text-white font-medium transition-all duration-200 shadow-lg shadow-neutral-900/25 hover:shadow-xl hover:shadow-neutral-900/35 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "uploading" ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> 
                  Uploading {progress}%
                </span>
              ) : status === "processing" ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> 
                  Generating Content...
                </span>
              ) : (
                "Begin Upload"
              )}
            </Button>
          )}
        </div>

      </CardContent>
    </Card>
  )
}
