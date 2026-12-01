"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { validateUsername } from "@/lib/story/validation";
import { getExternalStoryViewerUrl } from "@/lib/site";

/** Dispatched by explicit profile actions that open the external viewer. */
export const OPEN_EXTERNAL_VIEWER_EVENT = "iv:open-external-viewer";

export function StoryTool() {
  const t = useTranslations("StoryTool");
  const [input, setInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const redirectToViewer = useCallback((rawUsername: unknown) => {
    const { valid, normalized } = validateUsername(rawUsername);
    if (!valid) {
      setFormError(t("validationFallback"));
      inputRef.current?.focus();
      return;
    }

    setFormError(null);
    setInput(normalized);
    window.location.assign(getExternalStoryViewerUrl(normalized));
  }, [t]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    redirectToViewer(input);
  }

  useEffect(() => {
    function onExternalSearch(e: Event) {
      redirectToViewer((e as CustomEvent<unknown>).detail);
    }
    window.addEventListener(OPEN_EXTERNAL_VIEWER_EVENT, onExternalSearch);
    return () => window.removeEventListener(OPEN_EXTERNAL_VIEWER_EVENT, onExternalSearch);
  }, [redirectToViewer]);

  return (
    <div className="w-full">
      {/* Outer Glow Card Container */}
      <div className="relative rounded-3xl p-1.5 sm:p-2 bg-gradient-to-r from-brand-violet/30 via-brand-orchid/30 to-brand-ember/30 shadow-xl shadow-brand-orchid/10 transition-all focus-within:shadow-2xl focus-within:shadow-brand-orchid/20">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 sm:flex-row relative rounded-2xl bg-surface p-1.5"
          aria-label={t("searchAriaLabel")}
        >
          <div className="relative flex-1 flex items-center">
            <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-foreground/45">
              <span className="font-bold text-lg text-brand-orchid">@</span>
            </div>
            <input
              ref={inputRef}
              id="hero-search-input"
              type="text"
              inputMode="text"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder={t("inputPlaceholder")}
              aria-label={t("inputAriaLabel")}
              className="w-full rounded-xl bg-transparent ps-10 pe-10 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-foreground outline-none placeholder:text-foreground/45"
            />
            {input && (
              <button
                type="button"
                onClick={() => {
                  setInput("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear input"
                className="absolute inset-y-0 end-0 flex items-center pe-3 text-foreground/40 hover:text-foreground cursor-pointer"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface-muted text-xs font-bold">
                  ✕
                </span>
              </button>
            )}
          </div>

          <button
            type="submit"
            className="relative overflow-hidden group brand-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-7 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-md shadow-brand-orchid/25 transition-all duration-300 hover:shadow-lg hover:shadow-brand-orchid/40 hover:opacity-95 active:scale-[0.98] cursor-pointer"
          >
            {/* Shimmer sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />

            <span className="relative z-10">{t("continueToViewer")}</span>
            <svg
              className="relative z-10 h-4 w-4 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>

      {formError && (
        <div role="alert" className="mt-2.5 flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/30 px-3.5 py-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" />
            <path strokeLinecap="round" d="M12 8v4m0 4h.01" />
          </svg>
          <span>{formError}</span>
        </div>
      )}

      <p className="mt-2.5 text-xs text-foreground/50 text-center lg:text-start">{t("disclaimer")}</p>
    </div>
  );
}
