import { useState } from "react";

const CharacterGrid = ({ anime }) => {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const characters = anime.characters || [];

  if (!characters.length) return null;

  return (
    <section className="animate-fade-slide-up space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
            Cast & Powers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
            Main & Key Characters
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Click any character card to inspect their signature ability and story role.
          </p>
        </div>
        <span className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
          {characters.length} Featured Characters
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {characters.map((char, idx) => (
          <button
            key={`${anime.id}-char-${char.name}`}
            type="button"
            onClick={() => setSelectedCharacter(char)}
            style={{ animationDelay: `${idx * 65}ms` }}
            className="animate-fade-slide-up group text-left bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-orange-500/70 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-orange-500/10 flex flex-col cursor-pointer"
          >
            <div className="flex items-stretch gap-4 p-4">
              <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden bg-slate-800 border border-slate-700/70">
                <img
                  src={char.image}
                  alt={char.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = anime.image;
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col justify-between py-0.5 min-w-0">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-orange-500/15 text-orange-400 border border-orange-500/25 text-[10px] font-bold uppercase tracking-wide">
                    {char.role}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1.5 group-hover:text-orange-400 transition-colors truncate">
                    {char.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-3 leading-relaxed">
                    {char.bio}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto px-4 py-2.5 bg-slate-950/60 border-t border-slate-800/70 flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-400 truncate">
                <span className="text-slate-500 font-medium">Ability: </span>
                <span className="text-slate-200 font-semibold">{char.ability}</span>
              </span>
              <span className="text-orange-400 font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                Details →
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Character Spotlight Modal */}
      {selectedCharacter && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCharacter(null)}
        >
          <div
            className="animate-fade-in-scale bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl shadow-orange-500/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row gap-5 p-6">
              <div className="w-full sm:w-40 h-56 sm:h-52 shrink-0 rounded-2xl overflow-hidden bg-slate-800 border border-slate-700">
                <img
                  src={selectedCharacter.image}
                  alt={selectedCharacter.name}
                  onError={(e) => {
                    e.currentTarget.src = anime.image;
                  }}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-3 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-bold">
                      {selectedCharacter.role}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white mt-2">
                      {selectedCharacter.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCharacter(null)}
                    aria-label="Close character spotlight"
                    className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
                  <span className="text-slate-400">Signature Power / Style: </span>
                  <span className="text-orange-400 font-bold">
                    {selectedCharacter.ability}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedCharacter.bio}
                </p>

                <div className="text-xs text-slate-500 pt-1">
                  Featured in <span className="text-slate-300 font-semibold">{anime.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CharacterGrid;
