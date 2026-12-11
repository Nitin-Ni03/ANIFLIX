const WatchSequence = ({ anime }) => {
  const sequence = anime.watchOrder || [];
  if (!sequence.length) return null;

  return (
    <section className="animate-fade-slide-up space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
            Viewing Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
            Recommended Watch Sequence
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Follow this step-by-step order to experience the story without spoilers or confusion.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Essential Canon
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-semibold">
            Optional / Bonus
          </span>
        </div>
      </div>

      <div className="relative pl-6 sm:pl-9 space-y-5">
        {/* Animated vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-0.5 rounded-full bg-linear-to-b from-orange-500 via-amber-400 to-orange-500/20 animate-timeline-flow"
        />

        {sequence.map((item, idx) => (
          <div
            key={`${anime.id}-seq-${item.step}`}
            style={{ animationDelay: `${idx * 70}ms` }}
            className="animate-fade-slide-up relative group"
          >
            {/* Step marker */}
            <div
              className={`absolute -left-6 sm:-left-9 top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-extrabold border-2 transition-transform duration-300 group-hover:scale-110 ${
                item.recommended
                  ? "bg-orange-500 border-slate-950 text-white shadow-md shadow-orange-500/40"
                  : "bg-slate-800 border-slate-700 text-slate-300"
              }`}
            >
              {item.step}
            </div>

            <div className="bg-slate-900/55 hover:bg-slate-900/90 border border-slate-800/80 hover:border-orange-500/50 rounded-2xl p-5 transition-all duration-300 hover:translate-x-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  {item.recommended ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Essential
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-400 border border-slate-700">
                      Optional
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-lg bg-orange-500/15 text-orange-400 border border-orange-500/25">
                    {item.type}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200">
                    {item.episodesOrRuntime}
                  </span>
                  <span className="text-slate-400">{item.year}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mt-3">
                {item.note}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WatchSequence;
