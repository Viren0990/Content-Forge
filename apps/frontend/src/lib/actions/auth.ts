"use server"

import { SigninInput, signinSchema } from "@repo/types"
import { RegisterSchema, type RegisterInput } from "@repo/types"
import { cookies } from "next/headers"

export async function registerUser(data: RegisterInput) {
  const result = RegisterSchema.safeParse(data)
  
  if (!result.success) {
    return { success: false, error: "Invalid data format" }
  }


  try {
    const response = await fetch("http://localhost:4000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(result.data),
    })

    const responseData = await response.json()
    console.log(responseData)
    if (!response.ok) {
      // 👇 NEW: Handle Rate Limiting for Registration
      if (response.status === 429) {
         return { success: false, error: "Too many attempts. Please wait a minute." };
      }

      return { 
        success: false, 
        error: responseData.message || responseData.error || "Failed to create account." 
      }
    }

    return { success: true, data: responseData }

  } catch (error) {
    console.error("Registration Error:", error)
    return { success: false, error: "Connection to server failed. Is the backend running?" }
  }
}

export async function loginUser(data: SigninInput) {
  const result = signinSchema.safeParse(data)
  
  if (!result.success) {
    return { success: false, error: "Invalid input data" }
  }

  try {
    const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    const response = await fetch(`${BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.data),
    })

    const responseData = await response.json()

    if (!response.ok) {
      if (response.status === 429) {
         return { success: false, error: "Too many login attempts. Please try again in a minute." };
      }

      return { 
        success: false, 
        error: responseData.message || "Invalid credentials" 
      }
    }
    
    const { accessToken, refreshToken } = responseData
    const cookieStore = await cookies()
    
    cookieStore.set("session", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60, 
      path: "/",
      sameSite: "lax",
    })
    
    if (refreshToken) {
      cookieStore.set("refresh_token", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7, 
        path: "/",
        sameSite: "lax",
      })
    }

    return { success: true }

  } catch (error) {
    console.error("Login Error:", error)
    return { success: false, error: "Connection failed" }
  }
}

import { redirect } from "next/navigation"


export async function logoutAction() {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get("session")?.value

  // 1. Call Backend to invalidate refresh token in DB
  // We don't throw an error if this fails, we just proceed to clear cookies
  if (accessToken) {
    try {
      const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
      
      await fetch(`${BACKEND_URL}/auth/logout`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
        },
      })
    } catch (error) {
      console.error("Backend logout failed:", error)
    }
  }

  // 2. Delete HttpOnly Cookies (This is the critical part)
  cookieStore.delete("session")
  cookieStore.delete("refresh_token")

  // 3. Return success to the client
  return { success: true }
}