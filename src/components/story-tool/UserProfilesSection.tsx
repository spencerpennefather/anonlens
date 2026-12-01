"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { getExternalStoryViewerUrl, EXTERNAL_STORY_VIEWER_URL } from "@/lib/site";
import { validateUsername } from "@/lib/story/validation";

interface ProfileCard {
  username: string;
  displayName: string;
  initials: string;
  isDemo: boolean;
}

const DEMO_PROFILES: ProfileCard[] = [
  { username: "cristiano", displayName: "Cristiano Ronaldo", initials: "CR", isDemo: true },
  { username: "leomessi", displayName: "Lionel Messi", initials: "LM", isDemo: true },
  { username: "selenagomez", displayName: "Selena Gomez", initials: "SG", isDemo: true },
  { username: "kyliejenner", displayName: "Kylie Jenner", initials: "KJ", isDemo: true },
];

export function UserProfilesSection() {
  const t = useTranslations("UserProfiles");
  const [addedProfiles, setAddedProfiles] = useState<ProfileCard[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const profiles = [...DEMO_PROFILES, ...addedProfiles];

  function handleAddProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { valid, normalized } = validateUsername(usernameInput);

    if (!valid) {
      setFormError(t("invalidUsername"));
      setStatusMessage(null);
      return;
    }

    if (profiles.some((profile) => profile.username === normalized)) {
      setFormError(t("duplicateUsername"));
      setStatusMessage(null);
      return;
    }

    setAddedProfiles((current) => [
      ...current,
      {
        username: normalized,
        displayName: `@${normalized}`,
        initials: normalized.slice(0, 2).toUpperCase(),
        isDemo: false,
      },
    ]);
    setUsernameInput("");
    setFormError(null);
    setStatusMessage(t("profileAdded"));
  }

  function toggleForm() {
    setIsFormOpen((open) => !open);
    setFormError(null);
    setStatusMessage(null);
  }

  return (
    <section
      id="profile-links"
      aria-labelledby="profile-links-title"
      className="border-b border-border/70 bg-background px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orchid">
              {t("sectionEyebrow")}
            </p>
            <h2
              id="profile-links-title"
              className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              {t("sectionTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/65">
              {t("sectionDescription")}
            </p>
          </div>

          <button
            type="button"
            aria-expanded={isFormOpen}
            aria-controls="add-profile-form"
            onClick={toggleForm}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-orchid/30 bg-surface px-4 py-2.5 text-sm font-semibold text-brand-orchid transition-colors hover:border-brand-orchid/60 hover:bg-brand-orchid/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orchid"
          >
            {isFormOpen ? t("cancel") : t("addYourUsername")}
          </button>
        </div>

        {isFormOpen && (
          <form
            id="add-profile-form"
            onSubmit={handleAddProfile}
            className="mt-5 flex flex-col gap-3 rounded-2xl border border-border/80 bg-surface p-4 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label
                htmlFor="add-profile-username"
                className="mb-1.5 block text-sm font-semibold text-foreground"
              >
                {t("usernameLabel")}
              </label>
              <input
                id="add-profile-username"
                type="text"
                inputMode="text"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                value={usernameInput}
                onChange={(event) => {
                  setUsernameInput(event.target.value);
                  setFormError(null);
                  setStatusMessage(null);
                }}
                placeholder={t("usernamePlaceholder")}
                aria-invalid={formError !== null}
                aria-describedby={formError ? "add-profile-error" : undefined}
                className="min-h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/45 focus:border-brand-orchid focus:ring-2 focus:ring-brand-orchid/15"
              />
              {formError && (
                <p id="add-profile-error" role="alert" className="mt-2 text-sm font-medium text-red-600">
                  {formError}
                </p>
              )}
              {statusMessage && (
                <p role="status" aria-live="polite" className="mt-2 text-sm font-medium text-emerald-700">
                  {statusMessage}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="brand-gradient inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orchid"
            >
              {t("addProfile")}
            </button>
          </form>
        )}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile) => (
            <a
              key={`${profile.isDemo ? "demo" : "added"}-${profile.username}`}
              href={getExternalStoryViewerUrl(profile.username)}
              aria-label={t("openProfile", { username: `@${profile.username}` })}
              className="group flex min-h-36 items-center gap-4 rounded-2xl border border-border/80 bg-surface p-4 text-start shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-orchid/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orchid"
            >
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-violet via-brand-orchid to-brand-ember p-[2px] shadow-sm transition-transform group-hover:scale-105"
              >
                <span className="flex h-full w-full items-center justify-center rounded-full bg-surface text-sm font-extrabold text-brand-orchid">
                  {profile.initials}
                </span>
              </div>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-foreground transition-colors group-hover:text-brand-orchid">
                  {profile.displayName}
                </span>
                <span className="mt-0.5 block truncate text-xs text-foreground/55">
                  @{profile.username}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-orchid">
                  {profile.isDemo ? t("demoLabel") : t("addedLabel")}
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5 rtl:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href={EXTERNAL_STORY_VIEWER_URL}
            className="brand-gradient inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-orchid/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orchid"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            {t("exploreInstagramStories")}
          </a>
        </div>
      </div>
    </section>
  );
}
