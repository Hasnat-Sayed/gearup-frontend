// On Vercel the live address is known without any setting.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:5173");

export const CONTACT_EMAIL = "gearup@mail.com";
