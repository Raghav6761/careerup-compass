// Centralized auth config for Compass / Career Anchors. Uses the SAME Clerk
// instance as the auth hub so the session is shared across all
// *.careerup.co.il subdomains (and across localhost ports in dev).

// True on a real careerup.co.il domain (prod), false on localhost (dev).
export const isProductionDomain = /^([a-z0-9-]+\.)*careerup\.co\.il$/.test(
  window.location.hostname,
);

// Public dev key — same instance the hub uses on localhost (possible-firefly-61).
const DEV_PUBLISHABLE_KEY =
  "pk_test_cG9zc2libGUtZmlyZWZseS02MS5jbGVyay5hY2NvdW50cy5kZXYk";

export const CLERK_PUBLISHABLE_KEY = isProductionDomain
  ? (import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string)
  : DEV_PUBLISHABLE_KEY;

// The central auth hub that hosts the shared sign-in page.
export const AUTH_HUB_URL =
  (import.meta.env.VITE_AUTH_HUB_URL as string | undefined) ||
  (isProductionDomain ? "https://lgn.careerup.co.il" : "http://localhost:5174");

// The central API (auth-hub api-server). Compass posts results here with the
// Clerk token. Override per-env via VITE_CENTRAL_API_URL.
export const CENTRAL_API_URL =
  (import.meta.env.VITE_CENTRAL_API_URL as string | undefined) ||
  (isProductionDomain ? "https://lgn.careerup.co.il" : "http://localhost:3000");

// Send the user to the hub's branded sign-in page, returning here afterwards.
export function redirectToHubSignIn(): void {
  const ret = encodeURIComponent(window.location.href);
  window.location.href = `${AUTH_HUB_URL}/sign-in?redirect=${ret}`;
}
