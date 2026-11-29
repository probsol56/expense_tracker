import { AUTH_LINK_ERROR } from "@/lib/auth-routes";
import { SIGN_UP_MODE } from "@/lib/marketing";
import { LoginForm } from "./login-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; mode?: string }> }) {
  const { error, mode } = await searchParams;
  return <LoginForm linkError={error === AUTH_LINK_ERROR} initialMode={mode === SIGN_UP_MODE ? "sign-up" : "sign-in"} />;
}
