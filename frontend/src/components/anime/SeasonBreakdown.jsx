import { useState } from "react";

const SeasonBreakdown = ({ anime }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const seasons = anime.seasons || [];
  const activeSeason = seasons[selectedIndex] || seasons[0];
  const maxEpisodes = Math.max(...seasons.map((s) => s.episodes || 1), 1);

  if (!seasons.length) return null;

  return (
    <section className="animate-fade-slide-up space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
            Episode Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
            Seasons & Episode Count
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Select a season or saga to inspect its exact episode count and story arc.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            {seasons.length} {seasons.length === 1 ? "Season" : "Seasons / Arcs"}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400">
            {anime.episodes} Total Episodes
          </span>
        </div>
      </div>

      {/* Season selector cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {seasons.map((season, index) => {
          const isSelected = index === selectedIndex;
          const barWidth = Math.max(
            14,
            Math.round(((season.episodes || 1) / maxEpisodes) * 100)
          );
          return (
            <button
              key={`${anime.id}-season-${season.seasonNumber}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                isSelected
                  ? "bg-slate-900/95 border-orange-500 shadow-lg shadow-orange-500/10 -translate-y-0.5"
                  : "bg-slate-900/45 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/75"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isSelected ? "text-orange-400" : "text-slate-400"
                    }`}
                  >
                    Season {season.seasonNumber} • {season.year}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-white mt-0.5 line-clamp-1">
                    {season.title}
                  </h3>
                </div>
                <span
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    isSelected
                      ? "bg-orange-500 text-white"
                      : "bg-slate-800 text-orange-400 group-hover:bg-slate-700"
                  }`}
                >
                  {season.episodes} Ep
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>{season.episodeRange}</span>
                <span>{season.studio}</span>
              </div>

              {/* Animated episode density bar */}
              <div className="mt-3 h-1.5 w-full bg-slate-800/90 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isSelected
                      ? "bg-linear-to-r from-orange-500 to-amber-400"
                      : "bg-slate-600 group-hover:bg-orange-500/70"
                  }`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active season detail panel */}
      {activeSeason && (
        <div
          key={`${anime.id}-detail-${activeSeason.seasonNumber}`}
          className="animate-fade-in-scale bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-7 relative overflow-hidden"
        >
          <div className="absolute -right-12 -top-12 w-44 h-44 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-bold">
                  Season {activeSeason.seasonNumber} Spotlight
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                  {activeSeason.episodeRange}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                  {activeSeason.year}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {activeSeason.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeSeason.description}
              </p>
            </div>

            <div className="shrink-0 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 min-w-[200px] text-center space-y-1">
              <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
                Episodes in Season
              </div>
              <div className="text-4xl font-extrabold text-orange-500">
                {activeSeason.episodes}
              </div>
              <div className="text-xs text-slate-400">
                Studio: <span className="text-slate-200 font-medium">{activeSeason.studio}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SeasonBreakdown;
