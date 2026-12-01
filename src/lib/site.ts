import { BRAND } from "@/lib/brand";

export const SITE_NAME = BRAND.name;
export const SITE_TAGLINE = BRAND.tagline;
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const SITE_URL = (
  rawSiteUrl && !rawSiteUrl.includes("vercel.app") && !rawSiteUrl.includes("netlify.app") && !rawSiteUrl.includes("localhost")
    ? rawSiteUrl
    : `https://${BRAND.domain}`
).replace(/\/$/, "");

export const SITE_DESCRIPTION =
  "Explore publicly available Instagram Stories, profiles, Highlights, posts, photos, videos, and Reels. No Instagram login or password required.";

export const SITE_SHORT_DESCRIPTION =
  "Instagram Story viewer for public content. No login required.";

export const EXTERNAL_STORY_VIEWER_URL = "https://instaviewstories.com/";

export function getExternalStoryViewerUrl(username?: string): string {
  if (!username) return EXTERNAL_STORY_VIEWER_URL;

  const url = new URL(EXTERNAL_STORY_VIEWER_URL);
  url.searchParams.set("u", username);
  return url.toString();
}

export const TWITTER_HANDLE = BRAND.twitterHandle;

export const CONTACT_EMAIL = BRAND.email;

export const NAV_LINKS = [
  { href: "/#features", key: "features" },
  { href: "/#how-it-works", key: "howItWorks" },
  { href: "/#why-anonlens", key: "whyUs" },
  { href: "/#faq", key: "faq" },
] as const;

export { MAIN_SITE_URL } from "@/lib/brand";

export const STORY_SECTIONS = [
  { id: "search", key: "storyHero" },
  { id: "features", key: "storyFeatures" },
  { id: "how-it-works", key: "storyHowItWorks" },
  { id: "why-anonlens", key: "storyWhy" },
  { id: "who-uses-it", key: "storyWho" },
  { id: "privacy", key: "storyPrivacy" },
  { id: "faq", key: "storyFaq" },
] as const;

export const FOOTER_TOOL_LINKS = [
  { href: "/#search", key: "toolStories" },
  { href: "/#search", key: "toolHighlights" },
  { href: "/#search", key: "toolReels" },
  { href: "/#search", key: "toolProfile" },
  { href: "/#search", key: "toolDownloader" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { href: "/about-us/", key: "linkAbout" },
  { href: "/contact-us/", key: "linkContact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy-policy/", key: "linkPrivacy" },
  { href: "/terms-and-conditions/", key: "linkTerms" },
  { href: "/disclaimer/", key: "linkDisclaimer" },
] as const;

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: BRAND.social.linkedin },
  { name: "Facebook", href: BRAND.social.facebook },
  { name: "Instagram", href: BRAND.social.instagram },
  { name: "Pinterest", href: BRAND.social.pinterest },
  { name: "X", href: BRAND.social.x },
  { name: "YouTube", href: BRAND.social.youtube },
] as const;

