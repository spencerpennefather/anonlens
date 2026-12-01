import Image from "next/image";

export function HeroIllustration() {
  return (
    <div className="relative mx-auto flex min-h-[360px] w-full max-w-[470px] items-center justify-center sm:min-h-[440px]">
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full bg-gradient-to-br from-brand-violet/15 via-brand-orchid/20 to-brand-ember/15 blur-3xl"
      />

      <div className="absolute left-[8%] top-[12%] z-20 hidden -rotate-6 items-center gap-2.5 rounded-2xl border border-border/70 bg-surface/95 p-2.5 shadow-lg shadow-brand-violet/10 backdrop-blur sm:flex">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-violet via-brand-orchid to-brand-ember p-[2px]">
          <span className="flex h-full w-full items-center justify-center rounded-full bg-surface text-[10px] font-bold text-brand-orchid">S</span>
        </span>
        <span className="pe-2">
          <span className="block text-[11px] font-bold text-foreground">Stories</span>
          <span className="mt-0.5 block text-[10px] text-foreground/55">Public profiles</span>
        </span>
      </div>

      <div className="absolute bottom-[13%] right-[4%] z-20 hidden rotate-3 items-center gap-2 rounded-2xl border border-border/70 bg-surface/95 px-3 py-2.5 shadow-lg shadow-brand-orchid/10 backdrop-blur sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <span className="text-[11px] font-semibold text-foreground">No login required</span>
      </div>

      <div aria-hidden="true" className="absolute right-[12%] top-[8%] h-3 w-3 rounded-full bg-brand-ember/80 shadow-[0_0_20px_rgba(255,106,61,0.5)]" />
      <div aria-hidden="true" className="absolute bottom-[18%] left-[12%] h-2.5 w-2.5 rounded-full bg-brand-violet/70 shadow-[0_0_18px_rgba(122,77,240,0.45)]" />

      <Image
        src="/mascot-pointing.png"
        alt="AnonLens mascot pointing toward public Instagram content"
        width={1156}
        height={1367}
        preload
        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 60vw, 420px"
        className="relative z-10 w-[min(90%,400px)] drop-shadow-[0_24px_36px_rgba(122,77,240,0.14)]"
      />

      <div className="absolute -bottom-1 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border/70 bg-surface/90 px-3.5 py-1.5 text-[10px] font-medium text-foreground/60 shadow-sm backdrop-blur">
        Stories <span className="mx-1.5 text-brand-orchid">·</span> Highlights <span className="mx-1.5 text-brand-orchid">·</span> Reels
      </div>
    </div>
  );
}
