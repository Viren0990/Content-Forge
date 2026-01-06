import api from "@/lib/api" 
import axios from "axios"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

type UploadProgressCallback = (percent: number) => void

export const uploadVideo = async (
  file: File,
  onProgress: UploadProgressCallback
): Promise<{ success: boolean; key?: string; error?: string; jobId?: string }> => {
  try {
    const { data: presignedData } = await api.post("/media/presigned-url", {
        fileName: file.name,
        contentType: file.type,
    });
    const { url, key } = presignedData
  

    await axios.put(url, file, {
      headers: {
        "Content-Type": file.type,
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          onProgress(percent)
        }
      },
    })

    console.log("Phase 2 Complete: File is in Storage")

      const result = await api.post(
        `/jobs`, 
        { 
          s3Key: key, 
          originalName: file.name 
        }
      )
    console.log("Phase 3 Complete: Backend Notified (Mock)")

    return { success: true, key, jobId: result.data.id }
  } catch (error:any) {
    console.error("Upload failed:", error)
    let errorMessage = "Upload failed. Please try again."

    if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const backendMessage = error.response?.data?.message;
        
        if (status === 429) {
            errorMessage = "You are doing that too fast! Please wait a minute before trying again.";
        }
        else if (Array.isArray(backendMessage)) {
            errorMessage = backendMessage.join(', ');
        } else if (typeof backendMessage === 'string') {
            errorMessage = backendMessage;
        }
    } 
    
    else if (error instanceof Error) {
        errorMessage = error.message;
    }
    return { 
      success: false, 
      error: errorMessage
    }
  }
}

export const validateVideoFile = (file: File): { valid: boolean; error?: string } => {
  if (!file.type.startsWith("video/")) {
    return { valid: false, error: "Please select a valid video file." }
  }
  
  if (file.size > 1024 * 1024 * 1024) {
    return { valid: false, error: "Video must be smaller than 1GB." }
  }
  
  return { valid: true }
}
