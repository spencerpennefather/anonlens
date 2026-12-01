export function HeroPhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[330px] select-none sm:max-w-[350px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[48px] bg-gradient-to-br from-brand-violet/20 via-brand-orchid/20 to-brand-ember/20 blur-3xl"
      />

      <div className="relative rounded-[38px] border-[6px] border-surface bg-[#170B1F] p-2.5 shadow-2xl shadow-brand-violet/20 ring-1 ring-border/70">
        <div className="absolute left-1/2 top-3.5 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-[#09060c]" />

        <div className="relative flex aspect-[9/17.5] flex-col overflow-hidden rounded-[29px] bg-[#21132d] p-3.5 text-white">
          <div className="relative z-10 flex items-center gap-1.5 pt-1">
            <span className="h-1 flex-1 rounded-full bg-white" />
            <span className="h-1 flex-1 rounded-full bg-white/35" />
            <span className="h-1 flex-1 rounded-full bg-white/20" />
          </div>

          <div className="relative z-10 mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-violet via-brand-orchid to-brand-ember p-[2px]">
                <span className="flex h-full w-full items-center justify-center rounded-full bg-[#21132d] text-xs font-bold">A</span>
              </span>
              <span>
                <span className="block text-xs font-semibold">public_creator</span>
                <span className="mt-0.5 block text-[10px] text-white/55">Sample story</span>
              </span>
            </div>
            <span className="text-sm text-white/60" aria-hidden="true">•••</span>
          </div>

          <div className="relative my-4 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[22px] bg-gradient-to-br from-[#4d2a88] via-[#bb5389] to-[#f29a61]">
            <div aria-hidden="true" className="absolute -end-10 -top-8 h-36 w-36 rounded-full bg-[#ffd78a]/80 blur-[1px]" />
            <div aria-hidden="true" className="absolute -bottom-12 -start-8 h-52 w-52 rounded-full bg-[#352051]/80 blur-[1px]" />
            <div aria-hidden="true" className="absolute bottom-0 h-2/5 w-full bg-gradient-to-t from-[#281d42]/90 to-transparent" />
            <div className="relative z-10 mx-5 rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-center backdrop-blur-sm">
              <p className="text-sm font-bold tracking-tight">A public Story</p>
              <p className="mt-1 text-[10px] text-white/80">Example preview</p>
            </div>
          </div>

          <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">Explore public Instagram</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Stories", "Highlights", "Reels"].map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-white/[0.06] px-1.5 py-2 text-center">
                  <span className="mx-auto mb-1.5 block h-5 w-5 rounded-full bg-gradient-to-br from-brand-violet to-brand-ember" />
                  <span className="text-[9px] font-medium text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-foreground/50">Illustrative preview · Public profiles only</p>
    </div>
  );
}
