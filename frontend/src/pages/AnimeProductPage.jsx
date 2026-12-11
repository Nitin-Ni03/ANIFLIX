import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { animeList } from "../data/data";
import SeasonBreakdown from "../components/anime/SeasonBreakdown";
import WatchSequence from "../components/anime/WatchSequence";
import CharacterGrid from "../components/anime/CharacterGrid";

const EMBERS = [
  { left: "10%", bottom: "14%", duration: "6.5s", delay: "0s", size: "w-1.5 h-1.5" },
  { left: "24%", bottom: "8%", duration: "7.8s", delay: "1.2s", size: "w-1 h-1" },
  { left: "42%", bottom: "18%", duration: "5.9s", delay: "2.1s", size: "w-2 h-2" },
  { left: "63%", bottom: "10%", duration: "7.2s", delay: "0.7s", size: "w-1.5 h-1.5" },
  { left: "78%", bottom: "16%", duration: "6.1s", delay: "1.8s", size: "w-1 h-1" },
  { left: "90%", bottom: "12%", duration: "8.2s", delay: "0.4s", size: "w-1.5 h-1.5" },
];

const TABS = [
  { id: "all", label: "All Info" },
  { id: "seasons", label: "Seasons & Episodes" },
  { id: "sequence", label: "Watch Sequence" },
  { id: "characters", label: "Characters" },
];

const AnimeProductContent = ({ anime, isSaved, onToggleWatchlist }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [bannerFallback, setBannerFallback] = useState(false);

  const heroBackdrop =
    !bannerFallback && anime.bannerImage ? anime.bannerImage : anime.image;

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans pb-20">
      {/* Hero Backdrop with Original Official Anime Art */}
      <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-slate-900">
        {/* Ken Burns Animated Real Anime Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={heroBackdrop}
            alt={`${anime.title} official key visual`}
            onError={() => setBannerFallback(true)}
            className="w-full h-full object-cover object-center opacity-45 animate-ken-burns select-none"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/75 to-slate-950/40" />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950/95 via-slate-950/60 to-transparent" />

          {/* Subtle ambient orange ember particles */}
          {EMBERS.map((ember, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              style={{
                left: ember.left,
                bottom: ember.bottom,
                "--ember-duration": ember.duration,
                "--ember-delay": ember.delay,
              }}
              className={`absolute ${ember.size} rounded-full bg-orange-400/70 blur-[1px] animate-ember`}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb / Back navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-xs sm:text-sm font-semibold text-slate-200 transition-all hover:-translate-x-0.5"
            >
              <svg
                className="w-4 h-4 text-orange-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Home
            </Link>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 backdrop-blur-md">
                {anime.audio || "Sub & Dub"}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 backdrop-blur-md">
                {anime.ageRating || "TV-14"}
              </span>
            </div>
          </div>

          {/* Main Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Poster Card */}
            <div className="lg:col-span-4 xl:col-span-3 flex justify-center lg:justify-start">
              <div className="animate-fade-in-scale group relative w-56 sm:w-64 lg:w-full max-w-[280px] rounded-2xl overflow-hidden border-2 border-slate-700/80 hover:border-orange-500 shadow-2xl shadow-orange-500/15 transition-all duration-500 hover:-translate-y-1.5">
                <div className="aspect-3/4 bg-slate-900">
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700 text-xs font-bold text-orange-400">
                  ⭐ {anime.rating.trim()}
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700 text-[11px] font-bold text-emerald-400">
                  {anime.status}
                </div>
              </div>
            </div>

            {/* Anime Details */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-5 animate-fade-slide-up">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-orange-400">
                  {anime.japaneseTitle}
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  {anime.title}
                </h1>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap items-center gap-2">
                {(anime.genres || []).map((genre) => (
                  <span
                    key={genre}
                    className="px-3.5 py-1 rounded-full text-xs font-semibold bg-orange-500/15 text-orange-300 border border-orange-500/30 hover:bg-orange-500/25 hover:scale-105 transition-all cursor-default"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Brief Explanation */}
              <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-3xl">
                {anime.synopsis}
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 max-w-3xl">
                <div className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Total Episodes
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                    {anime.episodes}
                  </div>
                </div>
                <div className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Seasons / Arcs
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-orange-400 mt-0.5">
                    {anime.seasons?.length || 1}
                  </div>
                </div>
                <div className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Release Year
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                    {anime.year}
                  </div>
                </div>
                <div className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Studio
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-1 truncate">
                    {anime.studio}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/sign-in"
                  className="px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Start Watching S1 • Ep 1
                </Link>

                <button
                  type="button"
                  onClick={onToggleWatchlist}
                  className={`px-5 py-3.5 rounded-xl font-bold text-sm border transition-all inline-flex items-center gap-2 cursor-pointer active:scale-[0.98] ${
                    isSaved
                      ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300"
                      : "bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-white"
                  }`}
                >
                  <span>{isSaved ? "✓ In Watchlist" : "+ Add to Watchlist"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("sequence");
                    document
                      .getElementById("anime-details-tabs")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-5 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-orange-400 font-semibold text-sm transition-all cursor-pointer"
                >
                  Watch Sequence →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Switch Between Existing Anime List */}
      <section className="border-b border-slate-900 bg-slate-950/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Switch Anime ({animeList.length} Available)
            </span>
            <span className="text-xs text-slate-500 hidden sm:inline">
              Select any title to view seasons, watch sequence &amp; characters
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {animeList.map((item) => {
              const isCurrent = item.id === anime.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(`/anime/${item.id}`)}
                  className={`shrink-0 flex items-center gap-3 p-2 pr-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "bg-orange-500/15 border-orange-500 text-white shadow-md shadow-orange-500/10"
                      : "bg-slate-900/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-10 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="text-left">
                    <div className="text-xs font-bold whitespace-nowrap">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {item.seasons?.length || 1} Seasons • {item.episodes} Ep
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area with Interactive Filter Tabs */}
      <div
        id="anime-details-tabs"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-14"
      >
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-900 pb-4">
          {TABS.map((tab) => {
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isTabActive
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                    : "bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {(activeTab === "all" || activeTab === "seasons") && (
          <SeasonBreakdown anime={anime} />
        )}

        {(activeTab === "all" || activeTab === "sequence") && (
          <WatchSequence anime={anime} />
        )}

        {(activeTab === "all" || activeTab === "characters") && (
          <CharacterGrid anime={anime} />
        )}
      </div>
    </div>
  );
};

const AnimeProductPage = () => {
  const { id } = useParams();
  const [watchlist, setWatchlist] = useState([]);

  const anime = id
    ? animeList.find((item) => String(item.id) === String(id))
    : animeList[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!anime) {
    return (
      <div className="bg-slate-950 text-white min-h-screen pt-28 pb-20 px-4 flex items-center justify-center font-sans">
        <div className="max-w-md w-full bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center space-y-5 animate-fade-in-scale">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 text-2xl font-bold">
            !
          </div>
          <h1 className="text-2xl font-extrabold">Anime Not Found</h1>
          <p className="text-sm text-slate-400">
            We couldn&apos;t find that title in the ANIFLIX library. Explore our featured series below.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/anime/1"
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition-colors"
            >
              Browse Catalog
            </Link>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition-colors"
            >
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isSaved = watchlist.includes(anime.id);
  const toggleWatchlist = () => {
    setWatchlist((prev) =>
      prev.includes(anime.id)
        ? prev.filter((item) => item !== anime.id)
        : [...prev, anime.id]
    );
  };

  return (
    <AnimeProductContent
      key={anime.id}
      anime={anime}
      isSaved={isSaved}
      onToggleWatchlist={toggleWatchlist}
    />
  );
};

export default AnimeProductPage;
