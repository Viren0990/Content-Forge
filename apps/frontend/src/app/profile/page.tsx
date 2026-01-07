
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { bodoni } from "@/app/fonts/fonts"
import { User, Mail, Calendar, Shield, Loader2 } from "lucide-react"
import { Navbar } from "@/components/common/Navbar";

// 1. This is now an ASYNC Server Component
export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session")?.value;

  if (!sessionToken) redirect("/auth/signin");

  const res = await fetch("http://localhost:4000/users", {
    headers: {
      Cookie: `session=${sessionToken}`, 
    },
  });

  if (!res.ok) {
     redirect("/auth/signin");
  }

  const user = await res.json();

  return (
    <div>
        <Navbar />
    <div className={`min-h-screen bg-stone-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8 ${bodoni.className}`}>
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Profile Settings</h1>
          <p className="text-neutral-500">Manage your account information</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
          
          {/* Banner / Avatar Section */}
          <div className="bg-neutral-900 h-32 relative">
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
              <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400">
                  <User className="w-10 h-10" />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-16 pb-8 px-8 text-center space-y-6">
            
            {/* Name & Email */}
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-neutral-900">{user?.name}</h2>
              <p className="text-neutral-500 font-medium">{user?.email}</p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 text-left">
              
              <div className="p-4 rounded-lg bg-stone-50 border border-stone-100 space-y-1">
                <div className="flex items-center text-neutral-400 mb-2">
                  <Mail className="w-4 h-4 mr-2" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Email Address</span>
                </div>
                <p className="text-neutral-900 font-medium truncate">{user?.email}</p>
              </div>

              <div className="p-4 rounded-lg bg-stone-50 border border-stone-100 space-y-1">
                <div className="flex items-center text-neutral-400 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Member Since</span>
                </div>
                <p className="text-neutral-900 font-medium">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : 'N/A'}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-stone-50 border border-stone-100 space-y-1 md:col-span-2">
                <div className="flex items-center text-neutral-400 mb-2">
                  <Shield className="w-4 h-4 mr-2" />
                  <span className="text-xs font-semibold uppercase tracking-wider">User ID</span>
                </div>
                <code className="text-sm bg-neutral-100 px-2 py-1 rounded text-neutral-600 font-mono break-all">
                  {user?.id}
                </code>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}