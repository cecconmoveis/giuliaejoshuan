import { NextResponse, type NextRequest } from "next/server"
import { copyCookies, updateSession } from "@/lib/supabase/middleware"

export async function middleware(request: NextRequest) {
  const { user, supabaseResponse } = await updateSession(request)
  const path = request.nextUrl.pathname

  if (path.startsWith("/dashboard") && !user) {
    const url = request.nextUrl.clone()
    url.pathname = "/login"
    url.searchParams.set("next", path)
    return copyCookies(supabaseResponse, NextResponse.redirect(url))
  }

  if (user && (path === "/login" || path === "/register" || path === "/forgot-password")) {
    const url = request.nextUrl.clone()
    url.pathname = "/dashboard"
    return copyCookies(supabaseResponse, NextResponse.redirect(url))
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
