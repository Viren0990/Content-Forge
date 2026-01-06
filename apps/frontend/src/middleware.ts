import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { jwtVerify } from "jose"

const protectedRoutes = ["/dashboard", "/profile", "/settings"]
const authRoutes = ["/auth/signin", "/auth/signup"]
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

async function verifyToken(token: string) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET)
    const { payload } = await jwtVerify(token, secret)
    return payload
  } catch (error) {
    return null
  }
}

async function attemptTokenRefresh(refreshToken: string, request: NextRequest) {
  try {
    const response = await fetch(`${BACKEND_URL}/auth/refresh-token`, {
      method: "POST",
      headers: { 
        "Cookie": `refresh_token=${refreshToken}`,
        "Content-Type": "application/json",
        "x-client-type": "middleware"
      },
    })

    const data = await response.json()
    if (!response.ok || !data.accessToken) return null


    request.cookies.set("session", data.accessToken)
    if (data.refreshToken) request.cookies.set("refresh_token", data.refreshToken)

 
    const nextResponse = NextResponse.next({
      request: { headers: request.headers },
    })

 
    nextResponse.cookies.set("session", data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60, // 1 hour
      path: "/",
    })

    if (data.refreshToken) {
      nextResponse.cookies.set("refresh_token", data.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      })
    }

    return nextResponse
  } catch (error) {
    console.error("Refresh failed:", error)
    return null
  }
}


function redirectToLogin(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/auth/signin", request.url))
  response.cookies.delete("session")
  return response
}


export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const sessionToken = request.cookies.get("session")?.value
  const refreshToken = request.cookies.get("refresh_token")?.value

  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route))
  const verifiedPayload = sessionToken ? await verifyToken(sessionToken) : null

  // 1. Logged in user trying to access Auth pages -> Redirect to Dashboard
  if (isAuthRoute && verifiedPayload) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // 2. Public Route -> Allow
  if (!isProtectedRoute) {
    return NextResponse.next()
  }

  // 3. Protected Route & Valid Token -> Allow
  if (verifiedPayload) {
    return NextResponse.next()
  }

  // 4. Protected Route & Expired Token & Has Refresh Token -> Try Refresh
  if (refreshToken) {
    const refreshedResponse = await attemptTokenRefresh(refreshToken, request)
    if (refreshedResponse) return refreshedResponse
  }

  // 5. Default: Access Denied -> Redirect to Login
  return redirectToLogin(request)
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}