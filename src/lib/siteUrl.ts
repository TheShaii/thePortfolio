// The site's public address: Vercel sets VERCEL_PROJECT_PRODUCTION_URL (host only) at build time; locally it's the dev server.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
