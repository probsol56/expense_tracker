import { AUTH_ROUTES } from "@/lib/auth-routes";

export const MARKETING_ROUTES = {
  /** Internal route the middleware rewrites "/" to for signed-out visitors. */
  landing: "/welcome",
} as const;

export const SIGN_UP_MODE = "sign-up";

/** Opens the login page on its "Create account" tab. */
export const SIGN_UP_HREF = `${AUTH_ROUTES.login}?mode=${SIGN_UP_MODE}`;
