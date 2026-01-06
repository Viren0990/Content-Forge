import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { VideoUploader } from "@/components/dashboard/VideoUploader"
import { Navbar } from "@/components/common/Navbar"
import { bodoni } from "@/app/fonts/fonts"
import { Sparkles, Zap, Clock } from "lucide-react"

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    redirect("/auth/signin")
  }

  return (
    <div className={`min-h-screen bg-linear-to-br from-stone-50 via-neutral-50 to-zinc-50 ${bodoni.className}`}>
      <Navbar />
      

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] bg-size-[32px_32px] pointer-events-none" />
      
      <div className="fixed top-32 right-20 w-64 h-64 border border-neutral-200/40 rounded-full pointer-events-none hidden lg:block" />
      <div className="fixed bottom-32 left-20 w-48 h-48 border border-neutral-200/30 pointer-events-none hidden lg:block" />
      
      {/* Main Content */}
      <div className="relative pt-24 pb-10 px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-2xl mx-auto mb-6 mt-4 text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
            TURN VIDEOS INTO VIRAL POSTS
          </h1>
          <div className="flex justify-center">
            <div className="w-24 h-0.5 bg-lineart-to-r from-transparent via-neutral-400 to-transparent" />
          </div>
          <p className="text-base text-neutral-600 max-w-xl mx-auto">
            Upload your video and let our AI craft compelling social media posts tailored to your content
          </p>
        </div>

        {/* Uploader */}
        <VideoUploader />

        {/* Feature Pills */}
        <div className="max-w-2xl mx-auto mt-12 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/80 border border-stone-200/80 rounded-full shadow-sm">
            <Sparkles className="h-4 w-4 text-neutral-700" />
            <span className="text-xs font-medium text-neutral-700">AI-Powered</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/80 border border-stone-200/80 rounded-full shadow-sm">
            <Zap className="h-4 w-4 text-neutral-700" />
            <span className="text-xs font-medium text-neutral-700">Instant Generation</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/80 border border-stone-200/80 rounded-full shadow-sm">
            <Clock className="h-4 w-4 text-neutral-700" />
            <span className="text-xs font-medium text-neutral-700">Save Hours</span>
          </div>
        </div>

        {/* Help Text */}
        <div className="max-w-2xl mx-auto mt-8 text-center">
          <p className="text-xs text-neutral-500">
            Pro tip: Videos with clear audio and good lighting produce better results
          </p>
        </div>
      </div>
    </div>
  )
}
