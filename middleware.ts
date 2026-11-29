import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { config as appConfig } from "@/lib/config";
import { AUTH_ROUTES } from "@/lib/auth-routes";
import { MARKETING_ROUTES } from "@/lib/marketing";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({ request });

  const supabase = createServerClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (values) => values.forEach(({ name, value, options }) => response.cookies.set(name, value, options)),
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Signed-out visitors (and crawlers) get the public landing page at "/"; the
  // URL stays "/" so it's what search engines index. Signed-in users get the dashboard.
  if (!user && request.nextUrl.pathname === AUTH_ROUTES.home) {
    const rewrite = NextResponse.rewrite(new URL(MARKETING_ROUTES.landing, request.url), { request });
    response.cookies.getAll().forEach((cookie) => rewrite.cookies.set(cookie));
    return rewrite;
  }

  return response;
}

// Next.js requires this export to be named exactly `config`.
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
