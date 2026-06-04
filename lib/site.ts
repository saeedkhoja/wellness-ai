/* Central site configuration used across metadata, sitemap, robots, manifest & JSON-LD. */

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://wellnessai.app").replace(/\/$/, "");

export const SITE_NAME = "Wellness AI";
export const SITE_TITLE = "Wellness AI — AI Face Wellness Scan: Sleep, Stress & Energy Insights";
export const SITE_TAGLINE = "See What Your Face Says About Your Wellbeing";

export const SITE_DESCRIPTION =
  "Wellness AI is a free AI-powered face wellness scanner. Upload a selfie and instantly get health & wellness insights — sleep quality, stress, energy, skin condition and dark circles — in seconds. Private, no signup, works worldwide.";

export const SITE_KEYWORDS = [
  "wellness AI", "AI wellness", "face wellness scan", "AI face analysis",
  "health AI", "AI health scan", "facial wellness analysis", "AI skin analysis",
  "sleep quality test", "stress detection AI", "energy level analysis",
  "dark circles detection", "biohacking app", "selfie health scan",
  "AI face scanner", "wellness score", "face health analysis",
  "AI", "health", "wellness", "facial analysis AI", "skin health AI",
  "free wellness test", "AI selfie analysis", "face wellness AI app",
];

export const TWITTER_HANDLE = "@wellnessai";

export const LOCALES = ["en", "ru", "uz", "es", "de", "fr", "ar", "hi"] as const;
