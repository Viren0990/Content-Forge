"use client"

import { useEffect, useRef, useState } from "react"
import { bodoni } from "@/app/fonts/fonts"
import { uploadVideo, validateVideoFile } from "@/lib/actions/upload"
import api from "@/lib/api"
import { UploadCard } from "./upload/UploadCard"
import { ResultsDisplay } from "./upload/ResultsDisplay"

import { Status, JobResult } from "@/lib/validations/common"

export const VideoUploader = () => {
  const pollRef = useRef<NodeJS.Timeout | null>(null);
  
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [jobResult, setJobResult] = useState<JobResult | null>(null)

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [])

  const pollJobStatus = async (id: string) => {
    setStatus("processing")

    if (pollRef.current) clearInterval(pollRef.current)

    pollRef.current = setInterval(async () => {
      try {
        const res = await api.get(`/jobs/${id}`)
        
        if (res.data.status === 'COMPLETED') {
          if (pollRef.current) clearInterval(pollRef.current)
          setJobResult(res.data)
          setStatus("completed")
        } else if (res.data.status === 'FAILED') {
          if (pollRef.current) clearInterval(pollRef.current)
          setStatus("error")
          setErrorMessage("AI processing failed. Please try again.")
        }
      } catch (error) {
        console.error("Polling error", error)
      }
    }, 3000)
  }

  const handleFileChange = (selectedFile: File) => {
    const validation = validateVideoFile(selectedFile)
    
    if (!validation.valid) {
      setStatus("error")
      setErrorMessage(validation.error || "Invalid file")
      return
    }
    
    setFile(selectedFile)
    setStatus("idle")
    setErrorMessage("")
    setProgress(0)
    setJobResult(null)
  }

  const handleUpload = async () => {
    if (!file) return

    setStatus("uploading")
    setProgress(0)

    const result = await uploadVideo(file, setProgress)

    if (result.success && result.jobId) {
      await pollJobStatus(result.jobId)
    } else {
      setStatus("error")
      setErrorMessage(result.error || "Upload failed. Please try again.")
    }
  }

  const handleReset = () => {
    setFile(null)
    setStatus("idle")
    setProgress(0)
    setJobResult(null)
    setErrorMessage("")
  }

  return (
    <div className={`w-full max-w-4xl mx-auto space-y-8 ${bodoni.className}`}>
      <UploadCard
        file={file}
        status={status}
        progress={progress}
        errorMessage={errorMessage}
        onFileChange={handleFileChange}
        onUpload={handleUpload}
        onReset={handleReset}
      />

      {status === "completed" && jobResult && (
        <ResultsDisplay results={jobResult} />
      )}
    </div>
  )
}
