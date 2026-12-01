import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StoryTool } from "@/components/story-tool/StoryTool";
import { UserProfilesSection } from "@/components/story-tool/UserProfilesSection";
import { HeroIllustration } from "@/components/redesign/HeroIllustration";
import { FeatureRail } from "@/components/redesign/FeatureRail";
import { HowItWorks } from "@/components/redesign/HowItWorks";
import { WhyAnonLens } from "@/components/redesign/WhyAnonLens";
import { WhoUsesIt } from "@/components/redesign/WhoUsesIt";
import { PrivacySection } from "@/components/redesign/PrivacySection";
import { FinalCta } from "@/components/redesign/FinalCta";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import {
  webPageSchema,
  webApplicationSchema,
  howToSchema,
  faqPageSchema,
} from "@/lib/seo/schema";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPathname } from "@/i18n/navigation";
import { buildLanguageAlternates } from "@/i18n/alternates";
import { getOgLocale } from "@/i18n/locales";
import { EXTERNAL_STORY_VIEWER_URL, SITE_NAME } from "@/lib/site";

type Props = PageProps<"/[locale]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });
  return buildMetadata({
    title: t("metaTitle", { siteName: SITE_NAME }),
    description: t("metaDescription"),
    ...(locale === "en"
      ? {
          keywords: [
            "Instagram Story Viewer",
            "Free Instagram Story Viewer",
            "Instagram Profile Viewer",
            "Instagram Highlights Viewer",
            "Instagram Story Downloader",
            "Instagram Highlights Downloader",
            "Instagram Reels Downloader",
            "Instagram Video Downloader",
            "Instagram Photo Downloader",
            "Instagram Profile Photo Downloader",
          ],
        }
      : {}),
    path: "/",
    localizedPath: getPathname({ href: "/", locale }),
    languageAlternates: buildLanguageAlternates("/"),
    ogLocale: getOgLocale(locale),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });

  const homeFaqs = Array.from({ length: 12 }, (_, i) => i + 1).map((n) => ({
    question: t(`faq${n}Q` as "faq1Q"),
    answer: t(`faq${n}A` as "faq1A"),
  }));

  const howToSteps = [
    {
      name: t("step1Title"),
      text: t("step1Text"),
    },
    {
      name: t("step2Title"),
      text: t("step2Text"),
    },
    {
      name: t("step3Title"),
      text: t("step3Text"),
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: `${SITE_NAME}: Instagram Story Viewer`,
            description: t("metaDescription"),
            path: `/${locale}/`,
          }),
          webApplicationSchema(),
          howToSchema(howToSteps),
          faqPageSchema(homeFaqs),
        ]}
      />

      {/* ── 1. Hero ── */}
      <section id="search" className="relative isolate scroll-mt-20 overflow-hidden border-b border-border/70 bg-surface-muted/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -end-20 h-[400px] w-[400px] rounded-full opacity-15 blur-3xl brand-gradient"
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-4 px-4 py-2 sm:px-6 sm:py-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-orchid/20 bg-surface/90 px-3 py-1 text-[11px] font-semibold text-brand-orchid shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t("heroEyebrow")}
            </div>

            <h1 className="mt-3 text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              {t("h1")}
            </h1>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-5 text-foreground/70 sm:text-base sm:leading-6 lg:mx-0">
              {t.rich("sub1", {
                storyViewerLink: (chunks) => (
                  <a
                    href={EXTERNAL_STORY_VIEWER_URL}
                    className="font-semibold text-brand-orchid underline decoration-brand-orchid/40 underline-offset-2 hover:text-brand-violet"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] font-medium text-foreground/60 lg:justify-start">
              <span className="inline-flex items-center gap-2">
                <span className="text-emerald-600">✓</span>{t("badgeFree")}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-emerald-600">✓</span>{t("badgeNoRegistration")}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-emerald-600">✓</span>{t("badgePublicOnly")}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-border/80 bg-surface/90 p-3 shadow-lg shadow-brand-violet/5 sm:p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-orchid">
                {t("toolSectionEyebrow")}
              </p>
              <h2 className="mt-1 text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                {t("toolSectionTitle")}
              </h2>
              <p className="mt-1 text-xs leading-4 text-foreground/60">
                {t("toolSectionText")}
              </p>
              <div className="mt-3">
                <StoryTool />
              </div>
            </div>

            <a
              href="#how-it-works"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-orchid transition-colors hover:text-brand-violet"
            >
              {t("howItWorksTitle")}
              <svg aria-hidden="true" className="h-3.5 w-3.5 rtl:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center">
              <div aria-hidden="true" className="absolute inset-8 rounded-full bg-gradient-to-br from-brand-violet/15 via-brand-orchid/15 to-brand-ember/15 blur-3xl" />
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      <UserProfilesSection />

      {/* About and content guidance */}
      <section className="py-12 sm:py-16 border-b border-border/70">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            {t("introTitle")}
          </h2>
          <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-foreground/75">
            <p>{t("introText1")}</p>
            <p>{t("introText2")}</p>
            <p>{t("introText3")}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-border/80 bg-surface p-6">
              <h3 className="text-lg font-bold">{t("publicVsPrivateTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t("publicVsPrivateText")}</p>
            </article>
            <article className="rounded-3xl border border-border/80 bg-surface p-6">
              <h3 className="text-lg font-bold">{t("storyExplanationTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t("storyExplanationText")}</p>
            </article>
            <article className="rounded-3xl border border-border/80 bg-surface p-6">
              <h3 className="text-lg font-bold">{t("highlightExplanationTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t("highlightExplanationText")}</p>
            </article>
            <article className="rounded-3xl border border-border/80 bg-surface p-6">
              <h3 className="text-lg font-bold">{t("reelsPostsTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t("reelsPostsText")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── 2. Features as a horizontal rail of six story-frames ── */}
      <FeatureRail />

      {/* ── 3. How it works (3 steps) ── */}
      <HowItWorks />

      {/* ── 4. Why AnonLens (6 reasons + comparison table) ── */}
      <WhyAnonLens />

      {/* ── 5. Who uses it ── */}
      <WhoUsesIt />

      <section id="troubleshooting" className="py-12 sm:py-16 border-y border-border/70">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
              {t("troubleshootingTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-foreground/70">
              {t("troubleshootingIntro")}
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {[
              ["troubleshootingProfileTitle", "troubleshootingProfileText"],
              ["troubleshootingStoriesTitle", "troubleshootingStoriesText"],
              ["troubleshootingHighlightsTitle", "troubleshootingHighlightsText"],
              ["troubleshootingLinkTitle", "troubleshootingLinkText"],
              ["troubleshootingPostTitle", "troubleshootingPostText"],
              ["troubleshootingDownloadTitle", "troubleshootingDownloadText"],
              ["troubleshootingMediaTitle", "troubleshootingMediaText"],
              ["troubleshootingBrowserTitle", "troubleshootingBrowserText"],
            ].map(([titleKey, textKey]) => (
              <article key={titleKey} className="rounded-2xl border border-border/80 bg-surface p-5">
                <h3 className="text-base font-bold">{t(titleKey as "troubleshootingProfileTitle")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t(textKey as "troubleshootingProfileText")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Privacy & Safety ── */}
      <PrivacySection />

      {/* ── 7. FAQ (accordion) ── */}
      <section id="faq" className="py-12 sm:py-16 bg-surface-muted/30 border-y border-border/70">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Faq items={homeFaqs} title={t("faqTitle")} subtitle={t("faqIntro")} />
        </div>
      </section>

      {/* ── 8. Final CTA (scrolls up to search and focuses input) ── */}
      <FinalCta />
    </>
  );
}
