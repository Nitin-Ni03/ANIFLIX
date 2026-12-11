import dragonBall from "../assets/Dragon-Ball.jpg";
import aot from "../assets/aot.jpg";
import naruto from "../assets/Naruto.jpg";
import onePiece from "../assets/OnePiece.jpg";
import bleach from "../assets/Bleach.jpg";
import demonSlayer from "../assets/Demon-Slayer.jpg";
import jjk from "../assets/jjk.jpg";
import hxh from "../assets/hunterxhunter.webp";
import mha from "../assets/my-hero-academia.webp";

export const animeList = [
  {
    id: 1,
    title: "One Piece",
    japaneseTitle: "ONE PIECE (ワンピース)",
    image: onePiece,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21-wf37VakJmZqs.jpg",
    rating: "9.8",
    year: "1999",
    episodes: "1122+",
    studio: "Toei Animation",
    status: "Ongoing",
    ageRating: "TV-14",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Comedy", "Drama", "Fantasy"],
    synopsis:
      "Monkey D. Luffy sets sail across the treacherous Grand Line with his loyal Straw Hat Pirates in pursuit of the legendary treasure known as the One Piece, aiming to become the next King of the Pirates. Along the way, the crew topples tyrants, uncovers ancient void-century secrets, and forges unbreakable bonds.",
    seasons: [
      {
        seasonNumber: 1,
        title: "East Blue Saga",
        episodes: 61,
        episodeRange: "Ep 1 – 61",
        year: "1999 – 2001",
        studio: "Toei Animation",
        description:
          "Luffy begins his voyage in the East Blue, recruiting Zoro, Nami, Usopp, and Sanji while defeating Arlong and Buggy.",
      },
      {
        seasonNumber: 2,
        title: "Alabasta Saga",
        episodes: 74,
        episodeRange: "Ep 62 – 135",
        year: "2001 – 2002",
        studio: "Toei Animation",
        description:
          "Entering the Grand Line, the crew meets Tony Tony Chopper and clashes with Crocodile's Baroque Works to save Alabasta.",
      },
      {
        seasonNumber: 3,
        title: "Sky Island Saga",
        episodes: 71,
        episodeRange: "Ep 136 – 206",
        year: "2002 – 2004",
        studio: "Toei Animation",
        description:
          "The Straw Hats ride the Knock Up Stream into the clouds to confront the self-proclaimed god Enel on Skypiea.",
      },
      {
        seasonNumber: 4,
        title: "Water 7 & Enies Lobby Saga",
        episodes: 119,
        episodeRange: "Ep 207 – 325",
        year: "2004 – 2007",
        studio: "Toei Animation",
        description:
          "The crew declares war on the World Government at Enies Lobby to rescue Nico Robin and recruit shipwright Franky.",
      },
      {
        seasonNumber: 5,
        title: "Thriller Bark & Summit War Saga",
        episodes: 191,
        episodeRange: "Ep 326 – 516",
        year: "2007 – 2011",
        studio: "Toei Animation",
        description:
          "Brook joins at Thriller Bark before Luffy storms Impel Down and Marineford in a heartbreaking battle to save Ace.",
      },
      {
        seasonNumber: 6,
        title: "Fish-Man Island & Dressrosa Saga",
        episodes: 230,
        episodeRange: "Ep 517 – 746",
        year: "2011 – 2016",
        studio: "Toei Animation",
        description:
          "After a two-year timeskip, the reunited crew enters the New World and allies with Trafalgar Law to bring down Doflamingo.",
      },
      {
        seasonNumber: 7,
        title: "Whole Cake Island Saga",
        episodes: 145,
        episodeRange: "Ep 747 – 891",
        year: "2016 – 2019",
        studio: "Toei Animation",
        description:
          "Luffy infiltrates Emperor Big Mom's territory to rescue Sanji and faces Katakuri in a legendary duel.",
      },
      {
        seasonNumber: 8,
        title: "Wano Country Saga",
        episodes: 194,
        episodeRange: "Ep 892 – 1085",
        year: "2019 – 2023",
        studio: "Toei Animation",
        description:
          "An alliance of pirates, samurai, and minks raids Onigashima to liberate Wano from Kaido as Luffy awakens Gear 5.",
      },
      {
        seasonNumber: 9,
        title: "Egghead Island Saga",
        episodes: 37,
        episodeRange: "Ep 1086 – 1122+",
        year: "2024 – Present",
        studio: "Toei Animation",
        description:
          "The Straw Hats land on Dr. Vegapunk's futuristic island as the World Government unleashes its deadliest forces.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "One Piece: East Blue to Summit War",
        type: "TV Series",
        episodesOrRuntime: "Ep 1 – 516",
        year: "1999 – 2011",
        recommended: true,
        note: "Start from Episode 1. Covers the foundational pre-timeskip sagas through Marineford. Optional fillers can be skipped except the beloved G-8 arc (Ep 196–206).",
      },
      {
        step: 2,
        title: "One Piece Film: Strong World",
        type: "Movie",
        episodesOrRuntime: "1h 53m",
        year: "2009",
        recommended: false,
        note: "Best watched after Thriller Bark (around Ep 381). Written by creator Eiichiro Oda.",
      },
      {
        step: 3,
        title: "One Piece: New World (Fish-Man Island to Wano)",
        type: "TV Series",
        episodesOrRuntime: "Ep 517 – 1085",
        year: "2011 – 2023",
        recommended: true,
        note: "Continues directly after the two-year timeskip through Punk Hazard, Dressrosa, Whole Cake Island, and Wano.",
      },
      {
        step: 4,
        title: "One Piece Film: Red",
        type: "Movie",
        episodesOrRuntime: "1h 55m",
        year: "2022",
        recommended: false,
        note: "Watch after Ep 1030 (mid-Wano) for spoiler-free Shanks and Uta lore.",
      },
      {
        step: 5,
        title: "One Piece: Egghead Island Arc",
        type: "TV Series",
        episodesOrRuntime: "Ep 1086 – Ongoing",
        year: "2024 – Present",
        recommended: true,
        note: "Current Final Saga arc featuring upgraded animation and major world revelations.",
      },
    ],
    characters: [
      {
        name: "Monkey D. Luffy",
        role: "Main Protagonist",
        ability: "Gomu Gomu no Mi / Gear 5",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b40-MNypXsxSRb1R.png",
        bio: "Fearless captain of the Straw Hat Pirates whose rubber body and boundless willpower inspire allies around the globe.",
      },
      {
        name: "Roronoa Zoro",
        role: "Main Cast • Swordsman",
        ability: "Three-Sword Style & Conqueror's Haki",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b62-S7oAeA9WInjV.png",
        bio: "Luffy's first mate who wields three katanas in his quest to surpass Dracule Mihawk as the world's greatest swordsman.",
      },
      {
        name: "Nami",
        role: "Main Cast • Navigator",
        ability: "Clima-Tact & Zeus",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b723-vp5hPptgnNEC.png",
        bio: "Master cartographer and weather-manipulating strategist who guides the Thousand Sunny across impossible seas.",
      },
      {
        name: "Sanji",
        role: "Main Cast • Cook",
        ability: "Black Leg Style & Diable Jambe",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b305-6lisPmHtCnLT.png",
        bio: "Chivalrous martial-artist chef searching for the All Blue, fighting exclusively with blazing kicks.",
      },
      {
        name: "Nico Robin",
        role: "Main Cast • Archaeologist",
        ability: "Hana Hana no Mi",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b61-ywXUyyocEEqt.png",
        bio: "The sole survivor of Ohara capable of deciphering the ancient Poneglyphs that reveal true history.",
      },
      {
        name: "Tony Tony Chopper",
        role: "Main Cast • Doctor",
        ability: "Hito Hito no Mi & Rumble Ball",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b309-H64NhbJ2ywIQ.jpg",
        bio: "A blue-nosed reindeer doctor capable of seven transformative forms, determined to cure every illness.",
      },
    ],
  },
  {
    id: 2,
    title: "Naruto Shippuden",
    japaneseTitle: "NARUTO -ナルト- 疾風伝",
    image: naruto,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1735.jpg",
    rating: "9.6",
    year: "2007",
    episodes: "500",
    studio: "Studio Pierrot",
    status: "Completed",
    ageRating: "TV-14",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Drama", "Fantasy", "Supernatural"],
    synopsis:
      "Returning to Konohagakure after two and a half years of intense training with Jiraiya, an older and stronger Naruto Uzumaki faces the shadowy Akatsuki organization while trying to bring back his rogue friend Sasuke Uchiha and realize his dream of becoming Hokage.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Kazekage Rescue & Tenchi Bridge",
        episodes: 53,
        episodeRange: "Ep 1 – 53",
        year: "2007 – 2008",
        studio: "Studio Pierrot",
        description:
          "Team 7 reunites with Kakashi to rescue Gaara from the Akatsuki and tracks Orochimaru's hideout for Sasuke.",
      },
      {
        seasonNumber: 2,
        title: "Twelve Guardian Ninja & Akatsuki Suppression",
        episodes: 35,
        episodeRange: "Ep 54 – 88",
        year: "2008",
        studio: "Studio Pierrot",
        description:
          "Shikamaru leads a desperate counter-strike against immortal Akatsuki duo Hidan and Kakuzu as Naruto masters Wind Style.",
      },
      {
        seasonNumber: 3,
        title: "Itachi Pursuit & Pain's Assault",
        episodes: 87,
        episodeRange: "Ep 89 – 175",
        year: "2008 – 2010",
        studio: "Studio Pierrot",
        description:
          "Sasuke confronts his brother Itachi while Pain levels the Hidden Leaf Village, pushing Naruto to awaken Sage Mode.",
      },
      {
        seasonNumber: 4,
        title: "Five Kage Summit & Ninja War Prelude",
        episodes: 85,
        episodeRange: "Ep 176 – 260",
        year: "2010 – 2012",
        studio: "Studio Pierrot",
        description:
          "The Five Great Nations unite against Tobi's declaration of the Fourth Great Ninja War as Naruto tames Kurama's chakra.",
      },
      {
        seasonNumber: 5,
        title: "Fourth Shinobi World War: Confrontation & Climax",
        episodes: 115,
        episodeRange: "Ep 261 – 375",
        year: "2012 – 2014",
        studio: "Studio Pierrot",
        description:
          "Allied Shinobi Forces clash with reanimated legends including Madara Uchiha on an apocalyptic battlefield.",
      },
      {
        seasonNumber: 6,
        title: "Birth of the Ten-Tails' Jinchuriki",
        episodes: 56,
        episodeRange: "Ep 376 – 431",
        year: "2014 – 2015",
        studio: "Studio Pierrot",
        description:
          "Obito and Madara unleash the Infinite Tsukuyomi while Naruto and Sasuke receive Six Paths power.",
      },
      {
        seasonNumber: 7,
        title: "Kaguya Otsutsuki Strikes & Final Battle",
        episodes: 48,
        episodeRange: "Ep 432 – 479",
        year: "2015 – 2016",
        studio: "Studio Pierrot",
        description:
          "Team 7 seals the progenitor of chakra before Naruto and Sasuke settle their ideals at the Valley of the End.",
      },
      {
        seasonNumber: 8,
        title: "Epilogue: Hidden Leaf Chronicles",
        episodes: 21,
        episodeRange: "Ep 480 – 500",
        year: "2016 – 2017",
        studio: "Studio Pierrot",
        description:
          "Post-war stories adapting Sasuke Shinden, Shikamaru Hiden, and Naruto and Hinata's wedding.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Naruto (Original Series)",
        type: "Prequel Series",
        episodesOrRuntime: "220 Episodes",
        year: "2002 – 2007",
        recommended: true,
        note: "Essential first chapter! Watch Ep 1–135 (plus Ep 220) to experience the Chunin Exams and Sasuke Retrieval arc before Shippuden.",
      },
      {
        step: 2,
        title: "Naruto Shippuden (Main Story)",
        type: "TV Series",
        episodesOrRuntime: "Ep 1 – 479",
        year: "2007 – 2016",
        recommended: true,
        note: "Follows the complete Akatsuki conflict through the Fourth Great Ninja War and the final duel at the Valley of the End.",
      },
      {
        step: 3,
        title: "The Last: Naruto the Movie",
        type: "Canon Movie",
        episodesOrRuntime: "1h 52m",
        year: "2014",
        recommended: true,
        note: "Official canon film bridging the war finale (Ep 479) and the wedding epilogue (Ep 480–500).",
      },
      {
        step: 4,
        title: "Naruto Shippuden (Epilogue Arcs)",
        type: "TV Series",
        episodesOrRuntime: "Ep 480 – 500",
        year: "2016 – 2017",
        recommended: true,
        note: "Wraps up the Shippuden era with post-war character stories and Konoha's peaceful celebration.",
      },
      {
        step: 5,
        title: "Boruto: Naruto Next Generations",
        type: "Sequel Series",
        episodesOrRuntime: "293 Episodes",
        year: "2017 – 2023",
        recommended: false,
        note: "Optional next-generation continuation focusing on Naruto's son Boruto.",
      },
    ],
    characters: [
      {
        name: "Naruto Uzumaki",
        role: "Main Protagonist",
        ability: "Nine-Tails Chakra & Sage Mode",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b17-phjcWCkRuIhu.png",
        bio: "The hyperactive knucklehead ninja carrying the Nine-Tailed Fox who refuses to give up on peace or his friends.",
      },
      {
        name: "Sasuke Uchiha",
        role: "Deuteragonist",
        ability: "Sharingan, Rinnegan & Chidori",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b13-SISLEw1oAD7a.png",
        bio: "Last survivor of the Uchiha clan walking a path of vengeance that tests his bond with Naruto to the limit.",
      },
      {
        name: "Kakashi Hatake",
        role: "Main Cast • Mentor",
        ability: "Kamui & Lightning Blade",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b85-mkVBh2yjxjmx.png",
        bio: "The famed Copy Ninja and leader of Team 7 whose tactical genius guides the village through crisis.",
      },
      {
        name: "Sakura Haruno",
        role: "Main Cast • Medical Ninja",
        ability: "Strength of a Hundred Seal",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b145-IorfpI8arxeX.png",
        bio: "Disciple of Tsunade who becomes Konoha's strongest medical kunoichi with earth-shattering chakra control.",
      },
      {
        name: "Itachi Uchiha",
        role: "Supporting • Legend",
        ability: "Mangekyo Sharingan & Susanoo",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b14-9Kb1E5oel1ke.png",
        bio: "A prodigy who bore unimaginable darkness in silence to protect Konoha and his younger brother Sasuke.",
      },
      {
        name: "Shikamaru Nara",
        role: "Supporting • Strategist",
        ability: "Shadow Possession Jutsu",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b2007-QaesJlIZDifj.jpg",
        bio: "A laid-back genius with an IQ over 200 who turns every seemingly hopeless battle into a calculated checkmate.",
      },
    ],
  },
  {
    id: 3,
    title: "Bleach: TYBW",
    japaneseTitle: "BLEACH 千年血戦篇",
    image: bleach,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/116674-l2YlIyJzvGSV.jpg",
    rating: "9.5",
    year: "2022",
    episodes: "40+",
    studio: "Studio Pierrot",
    status: "Ongoing",
    ageRating: "TV-MA",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Supernatural"],
    synopsis:
      "After a thousand-year slumber, Yhwach and his ruthless Wandenreich Quincy army invade the Soul Society, shattering the Gotei 13 and threatening the balance of all realms. Ichigo Kurosaki must uncover the hidden truth of his own heritage to unlock his true Zanpakuto.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Part 1: The Blood Warfare",
        episodes: 13,
        episodeRange: "Ep 1 – 13",
        year: "2022",
        studio: "Studio Pierrot",
        description:
          "The Wandenreich launch a devastating surprise invasion of the Soul Society, stealing Bankai and forcing Ichigo into the Royal Palace.",
      },
      {
        seasonNumber: 2,
        title: "Part 2: The Separation",
        episodes: 13,
        episodeRange: "Ep 14 – 26",
        year: "2023",
        studio: "Studio Pierrot",
        description:
          "Uryu Ishida joins the Sternritter while the Soul Reapers unleash never-before-seen Bankai against the second Quincy assault.",
      },
      {
        seasonNumber: 3,
        title: "Part 3: The Conflict",
        episodes: 14,
        episodeRange: "Ep 27 – 40",
        year: "2024",
        studio: "Studio Pierrot",
        description:
          "The battle ascends to the Soul King's palace as Squad Zero, Shunsui Kyoraku, and the captains face Yhwach's elite Schutzstaffel.",
      },
      {
        seasonNumber: 4,
        title: "Part 4: The Calamity (Final Cour)",
        episodes: 12,
        episodeRange: "Upcoming Finale",
        year: "2026",
        studio: "Studio Pierrot",
        description:
          "The grand climax adapting the final chapters of Tite Kubo's Thousand-Year Blood War with expanded original scenes.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Bleach (Original Series)",
        type: "Prequel Series",
        episodesOrRuntime: "366 Episodes",
        year: "2004 – 2012",
        recommended: true,
        note: "Watch the canon arcs first (Soul Society, Arrancar, Fake Karakura Town, Fullbring). You can skip filler arcs such as the Bount Arc (Ep 64–108).",
      },
      {
        step: 2,
        title: "Bleach: TYBW — Part 1: The Blood Warfare",
        type: "TV Series",
        episodesOrRuntime: "13 Episodes",
        year: "2022",
        recommended: true,
        note: "Direct continuation after Episode 366 with movie-grade animation and Tite Kubo's direct supervision.",
      },
      {
        step: 3,
        title: "Bleach: TYBW — Part 2: The Separation",
        type: "TV Series",
        episodesOrRuntime: "13 Episodes",
        year: "2023",
        recommended: true,
        note: "Continues immediately from Ep 13 with major captain Bankai reveals.",
      },
      {
        step: 4,
        title: "Bleach: TYBW — Part 3: The Conflict",
        type: "TV Series",
        episodesOrRuntime: "14 Episodes",
        year: "2024",
        recommended: true,
        note: "Covers the Royal Palace siege and elite Sternritter showdowns leading into the finale.",
      },
    ],
    characters: [
      {
        name: "Ichigo Kurosaki",
        role: "Main Protagonist",
        ability: "True Zangetsu & Getsuga Tenshou",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b5-a7bkJgjhhigE.png",
        bio: "Substitute Soul Reaper uniting Shinigami, Hollow, Fullbringer, and Quincy bloodlines to defend his friends.",
      },
      {
        name: "Uryu Ishida",
        role: "Main Cast • Rival",
        ability: "The Antithesis & Quincy Vollstandig",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b564-a6LJitrjSfKC.jpg",
        bio: "Last surviving Quincy of the living world who walks a razor-thin line beside Yhwach for hidden reasons.",
      },
      {
        name: "Rukia Kuchiki",
        role: "Supporting • Soul Reaper",
        ability: "Sode no Shirayuki (Hakka no Togame)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b6-25WoBeWMZXBc.png",
        bio: "Lieutenant of Squad 13 whose ice-type Zanpakuto reaches absolute zero upon awakening Bankai.",
      },
      {
        name: "Kisuke Urahara",
        role: "Supporting • Genius",
        ability: "Benihime & Kannonbiraki Benihime Aratame",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b210-mw01NrQfRjzT.png",
        bio: "Eccentric candy-shop owner and former Squad 12 captain whose inventions turn impossible tides of war.",
      },
      {
        name: "Kenpachi Zaraki",
        role: "Supporting • Captain",
        ability: "Nozarashi",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b909-slhoFBon7oiH.jpg",
        bio: "Squad 11's battle-obsessed powerhouse who unlocks his true Zanpakuto inside Muken.",
      },
      {
        name: "Sosuke Aizen",
        role: "Supporting • Wildcard",
        ability: "Kyoka Suigetsu",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b1086-qR9218BjZTC0.png",
        bio: "Imprisoned master of complete hypnosis whose terrifying reiatsu becomes a crucial wildcard against Yhwach.",
      },
    ],
  },
  {
    id: 4,
    title: "Demon Slayer",
    japaneseTitle: "鬼滅の刃 (Kimetsu no Yaiba)",
    image: demonSlayer,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/101922-33MtJGsUSxga.jpg",
    rating: "9.7",
    year: "2019",
    episodes: "63",
    studio: "ufotable",
    status: "Ongoing",
    ageRating: "TV-MA",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Drama", "Fantasy", "Supernatural"],
    synopsis:
      "After his family is slaughtered by the Demon King Muzan Kibutsuji and his sister Nezuko is transformed into a demon, kind-hearted Tanjiro Kamado joins the Demon Slayer Corps. Armed with Water and Sun Breathing, he hunts the Twelve Kizuki to find a cure for Nezuko.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Unwavering Resolve Arc",
        episodes: 26,
        episodeRange: "Ep 1 – 26",
        year: "2019",
        studio: "ufotable",
        description:
          "Tanjiro passes Final Selection, teams up with Zenitsu and Inosuke, and battles Rui on Mount Natagumo.",
      },
      {
        seasonNumber: 2,
        title: "Season 2 (Part 1): Mugen Train Arc",
        episodes: 7,
        episodeRange: "Ep 27 – 33",
        year: "2021",
        studio: "ufotable",
        description:
          "Flame Hashira Kyojuro Rengoku leads the trio aboard the Mugen Train against Lower Rank One Enmu and Upper Rank Akaza.",
      },
      {
        seasonNumber: 3,
        title: "Season 2 (Part 2): Entertainment District Arc",
        episodes: 11,
        episodeRange: "Ep 34 – 44",
        year: "2021 – 2022",
        studio: "ufotable",
        description:
          "Sound Hashira Tengen Uzui infiltrates Yoshiwara with the trio for an explosive clash with Upper Rank Six siblings Daki and Gyutaro.",
      },
      {
        seasonNumber: 4,
        title: "Season 3: Swordsmith Village Arc",
        episodes: 11,
        episodeRange: "Ep 45 – 55",
        year: "2023",
        studio: "ufotable",
        description:
          "Tanjiro journeys to the hidden Swordsmith Village alongside Love and Mist Hashira to repel Hantengu and Gyokko.",
      },
      {
        seasonNumber: 5,
        title: "Season 4: Hashira Training Arc",
        episodes: 8,
        episodeRange: "Ep 56 – 63",
        year: "2024",
        studio: "ufotable",
        description:
          "The Corps undergoes grueling conditioning under the Hashira before Muzan's ambush drags everyone into the Infinity Castle.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Demon Slayer: Season 1",
        type: "TV Series",
        episodesOrRuntime: "26 Episodes",
        year: "2019",
        recommended: true,
        note: "Start here for Tanjiro and Nezuko's origin, training with Urokodaki, and the Mount Natagumo climax.",
      },
      {
        step: 2,
        title: "Mugen Train (Movie OR 7-Episode TV Arc)",
        type: "Movie / TV Arc",
        episodesOrRuntime: "7 Episodes / 1h 57m",
        year: "2020 – 2021",
        recommended: true,
        note: "The 7-episode TV version includes an original Episode 1 spotlighting Rengoku; both cover the exact same canon story.",
      },
      {
        step: 3,
        title: "Entertainment District Arc",
        type: "TV Series",
        episodesOrRuntime: "11 Episodes",
        year: "2021 – 2022",
        recommended: true,
        note: "Direct aftermath of Mugen Train featuring Tengen Uzui vs. Upper Rank Six.",
      },
      {
        step: 4,
        title: "Swordsmith Village Arc",
        type: "TV Series",
        episodesOrRuntime: "11 Episodes",
        year: "2023",
        recommended: true,
        note: "Follows up with Mitsuri, Muichiro, and a major turning point for Nezuko.",
      },
      {
        step: 5,
        title: "Hashira Training Arc → Infinity Castle Trilogy",
        type: "TV + Movie Trilogy",
        episodesOrRuntime: "8 Episodes + 3 Movies",
        year: "2024+",
        recommended: true,
        note: "Watch the 8-episode Hashira Training Arc before the theatrical Infinity Castle finale trilogy.",
      },
    ],
    characters: [
      {
        name: "Tanjiro Kamado",
        role: "Main Protagonist",
        ability: "Water Breathing & Hinokami Kagura",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b126071-BTNEc1nRIv68.png",
        bio: "An empathetic Demon Slayer with a keen sense of smell who never loses his humanity even toward defeated demons.",
      },
      {
        name: "Nezuko Kamado",
        role: "Main Cast",
        ability: "Blood Demon Art: Exploding Blood",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b127518-NRlq1CQ1v1ro.png",
        bio: "Tanjiro's younger sister who resists human blood and fights fiercely alongside slayers to protect innocent lives.",
      },
      {
        name: "Zenitsu Agatsuma",
        role: "Main Cast",
        ability: "Thunder Breathing: First Form",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b129131-FZrQ7lSlxmEr.png",
        bio: "A cowardly yet fiercely loyal swordsman who unleashes lightning-fast sword strikes when pushed beyond fear.",
      },
      {
        name: "Inosuke Hashibira",
        role: "Main Cast",
        ability: "Beast Breathing & Dual Serrated Blades",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/n129130-SJC0Kn1DU39E.jpg",
        bio: "Raised by boars in the mountains, Inosuke charges headfirst into battle with uncanny spatial awareness.",
      },
      {
        name: "Kyojuro Rengoku",
        role: "Supporting • Flame Hashira",
        ability: "Flame Breathing: Ninth Form Rengoku",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b129133-VlTPowwt68rJ.png",
        bio: "The radiant Flame Hashira whose unwavering duty and fiery spirit become Tanjiro's lifelong guiding light.",
      },
      {
        name: "Giyu Tomioka",
        role: "Supporting • Water Hashira",
        ability: "Water Breathing: Eleventh Form Dead Calm",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b130050-qsLThJs5VIbz.png",
        bio: "Stoic Water Hashira who spared Nezuko on day one and risked his life to vouch for the Kamado siblings.",
      },
    ],
  },
  {
    id: 5,
    title: "Jujutsu Kaisen",
    japaneseTitle: "呪術廻戦",
    image: jjk,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/113415-jQBSkxWAAk83.jpg",
    rating: "9.6",
    year: "2020",
    episodes: "47",
    studio: "MAPPA",
    status: "Ongoing",
    ageRating: "TV-MA",
    audio: "Sub & Dub",
    genres: ["Action", "Drama", "Supernatural"],
    synopsis:
      "High schooler Yuji Itadori swallows a cursed finger of Ryomen Sukuna to save his friends, becoming the vessel for the King of Curses. Under the guidance of the unmatched sorcerer Satoru Gojo, Yuji enters Tokyo Jujutsu High to exorcise lethal curses and consume all twenty fingers before his execution.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Cursed Child & Origin of Obedience",
        episodes: 24,
        episodeRange: "Ep 1 – 24",
        year: "2020 – 2021",
        studio: "MAPPA",
        description:
          "Yuji joins Megumi and Nobara at Tokyo Jujutsu High, clashing with Mahito, Special Grade curses, and the Kyoto sister school.",
      },
      {
        seasonNumber: 2,
        title: "Season 2: Hidden Inventory & Shibuya Incident",
        episodes: 23,
        episodeRange: "Ep 25 – 47",
        year: "2023",
        studio: "MAPPA",
        description:
          "Opens with Gojo and Geto's tragic past before erupting into the devastating Halloween Shibuya Incident.",
      },
      {
        seasonNumber: 3,
        title: "Season 3: The Culling Game",
        episodes: 24,
        episodeRange: "Upcoming",
        year: "2026",
        studio: "MAPPA",
        description:
          "In the ruins of post-Shibuya Japan, sorcerers are forced into Kenjaku's deadly battle royale across ten colonies.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Jujutsu Kaisen: Season 1",
        type: "TV Series",
        episodesOrRuntime: "24 Episodes",
        year: "2020 – 2021",
        recommended: true,
        note: "Recommended starting point—introduces cursed energy, Domain Expansion, and Yuji's core squad cleanly.",
      },
      {
        step: 2,
        title: "Jujutsu Kaisen 0",
        type: "Prequel Movie",
        episodesOrRuntime: "1h 45m",
        year: "2021",
        recommended: true,
        note: "Watch right after Season 1! Follows Yuta Okkotsu and explains Suguru Geto's backstory before Season 2.",
      },
      {
        step: 3,
        title: "Jujutsu Kaisen: Season 2",
        type: "TV Series",
        episodesOrRuntime: "23 Episodes",
        year: "2023",
        recommended: true,
        note: "Ep 1–5 cover Gojo's youth (Hidden Inventory); Ep 6–23 adapt the game-changing Shibuya Incident.",
      },
      {
        step: 4,
        title: "Jujutsu Kaisen: Season 3 (The Culling Game)",
        type: "Upcoming Sequel",
        episodesOrRuntime: "TBA",
        year: "2026",
        recommended: true,
        note: "Continues directly after Yuta's return at the end of Episode 47.",
      },
    ],
    characters: [
      {
        name: "Yuji Itadori",
        role: "Main Protagonist",
        ability: "Divergent Fist & Black Flash",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b127212-FVm2tD0erQ5B.png",
        bio: "Superhuman athlete turned sorcerer determined to give people proper deaths while suppressing Sukuna inside him.",
      },
      {
        name: "Satoru Gojo",
        role: "Main Cast • Strongest",
        ability: "Limitless, Six Eyes & Infinite Void",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b127691-9zqh1xpIubn7.png",
        bio: "Playful yet untouchable Special Grade teacher whose mere existence maintains the balance of the jujutsu world.",
      },
      {
        name: "Megumi Fushiguro",
        role: "Main Cast",
        ability: "Ten Shadows Technique",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b126635-L0y3I92JSUkN.png",
        bio: "Cool-headed tactical sorcerer summoning shikigami from shadows, harboring an unfinished Domain Expansion.",
      },
      {
        name: "Nobara Kugisaki",
        role: "Main Cast",
        ability: "Straw Doll Technique: Resonance",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b133700-f6sOO3TcgLV6.png",
        bio: "Fiercely confident sorcerer wielding hammer and nails who refuses to apologize for being herself.",
      },
      {
        name: "Kento Nanami",
        role: "Supporting • Grade 1",
        ability: "Ratio Technique (7:3)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b133704-8wLTGjc234q2.png",
        bio: "Former salaryman turned pragmatic Grade 1 sorcerer who fiercely protects the younger generation.",
      },
      {
        name: "Maki Zenin",
        role: "Supporting • Grade 4",
        ability: "Heavenly Restriction & Cursed Tools",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b134167-5TCytk45YByD.png",
        bio: "Born without cursed energy in the elite Zenin clan, she dominates curses through unmatched physical mastery.",
      },
    ],
  },
  {
    id: 6,
    title: "Attack on Titan",
    japaneseTitle: "進撃の巨人 (Shingeki no Kyojin)",
    image: aot,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/16498-8jpFCOcDmneX.jpg",
    rating: "9.8",
    year: "2013",
    episodes: "94",
    studio: "WIT STUDIO / MAPPA",
    status: "Completed",
    ageRating: "TV-MA",
    audio: "Sub & Dub",
    genres: ["Action", "Drama", "Fantasy", "Mystery"],
    synopsis:
      "For over a century, humanity survived behind three colossal walls to hide from man-eating Titans. When the Armored and Colossal Titans breach Wall Maria, Eren Yeager vows to eradicate every Titan—only to uncover a devastating truth about the world beyond the sea.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Fall of Shiganshina & Female Titan",
        episodes: 25,
        episodeRange: "Ep 1 – 25",
        year: "2013",
        studio: "WIT STUDIO",
        description:
          "Eren, Mikasa, and Armin join the Survey Corps after Wall Maria falls, discovering Eren's Titan power and the Female Titan.",
      },
      {
        seasonNumber: 2,
        title: "Season 2: Clash of the Titans",
        episodes: 12,
        episodeRange: "Ep 26 – 37",
        year: "2017",
        studio: "WIT STUDIO",
        description:
          "The Beast Titan appears inside Wall Rose as shocking betrayals shatter the 104th Cadet Corps.",
      },
      {
        seasonNumber: 3,
        title: "Season 3 Part 1: Royal Government",
        episodes: 12,
        episodeRange: "Ep 38 – 49",
        year: "2018",
        studio: "WIT STUDIO",
        description:
          "The Survey Corps goes underground to expose the false monarchy and uncover the secrets of the Reiss bloodline.",
      },
      {
        seasonNumber: 4,
        title: "Season 3 Part 2: Return to Shiganshina",
        episodes: 10,
        episodeRange: "Ep 50 – 59",
        year: "2019",
        studio: "WIT STUDIO",
        description:
          "Humanity risks everything to retake Wall Maria and unlock Grisha Yeager's basement, changing the story forever.",
      },
      {
        seasonNumber: 5,
        title: "The Final Season: Part 1",
        episodes: 16,
        episodeRange: "Ep 60 – 75",
        year: "2020 – 2021",
        studio: "MAPPA",
        description:
          "Perspective shifts across the ocean to Marley four years later as Eren launches a ruthless raid on Liberio.",
      },
      {
        seasonNumber: 6,
        title: "The Final Season: Part 2",
        episodes: 12,
        episodeRange: "Ep 76 – 87",
        year: "2022",
        studio: "MAPPA",
        description:
          "Marley invades Paradis while Eren and Zeke reach the Paths, triggering the earth-shaking Rumbling.",
      },
      {
        seasonNumber: 7,
        title: "The Final Chapters: Specials 1 & 2",
        episodes: 7,
        episodeRange: "2 Specials (Ep 88 – 94)",
        year: "2023",
        studio: "MAPPA",
        description:
          "Former enemies unite in one final sky-high battle atop the Founding Titan to decide humanity's fate.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Attack on Titan: Season 1",
        type: "TV Series",
        episodesOrRuntime: "25 Episodes",
        year: "2013",
        recommended: true,
        note: "Begin with Episodes 1–25 for the fall of Shiganshina and Trost defense.",
      },
      {
        step: 2,
        title: "Attack on Titan OVAs (No Regrets & Ilse's Notebook)",
        type: "OVA Specials",
        episodesOrRuntime: "5 OVAs (Recommended)",
        year: "2013 – 2015",
        recommended: false,
        note: "Watch 'No Regrets' (2 parts) after Season 1 for Captain Levi's canon origin before joining the Scouts.",
      },
      {
        step: 3,
        title: "Season 2 → Season 3 (Parts 1 & 2)",
        type: "TV Series",
        episodesOrRuntime: "34 Episodes Total",
        year: "2017 – 2019",
        recommended: true,
        note: "Watch Season 2 (12 eps), Season 3 Part 1 (12 eps), and Season 3 Part 2 (10 eps) straight through the Basement reveal.",
      },
      {
        step: 4,
        title: "The Final Season (Part 1 & Part 2)",
        type: "TV Series",
        episodesOrRuntime: "28 Episodes Total",
        year: "2020 – 2022",
        recommended: true,
        note: "Covers the Marley arc, War for Paradis, and the start of the Rumbling.",
      },
      {
        step: 5,
        title: "The Final Chapters: Special 1 & Special 2",
        type: "Finale Specials",
        episodesOrRuntime: "2 Feature Specials (or Ep 88–94)",
        year: "2023",
        recommended: true,
        note: "The definitive series finale concluding Eren, Mikasa, and Armin's decade-long journey.",
      },
    ],
    characters: [
      {
        name: "Eren Yeager",
        role: "Main Protagonist",
        ability: "Attack, Founding & War Hammer Titan",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b40882-dsj7IP943WFF.jpg",
        bio: "Driven by an obsessive yearning for freedom that evolves from protecting humanity to reshaping the entire world.",
      },
      {
        name: "Mikasa Ackerman",
        role: "Main Cast",
        ability: "Ackerman Reflexes & ODM Mastery",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b40881-F3gr1PkreDvj.png",
        bio: "Sworn protector of Eren whose extraordinary combat instincts rival an entire brigade of soldiers.",
      },
      {
        name: "Armin Arlert",
        role: "Main Cast • Strategist",
        ability: "Colossal Titan & Tactical Genius",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b46494-g7xYYuBtYPnO.png",
        bio: "Sharp-minded dreamer whose desperation-born strategies repeatedly rescue the Survey Corps from annihilation.",
      },
      {
        name: "Levi Ackerman",
        role: "Supporting • Captain",
        ability: "Humanity's Strongest Soldier",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b45627-CR68RyZmddGG.png",
        bio: "Captain of the Special Operations Squad known for unmatched dual-blade speed and ruthless precision against Titans.",
      },
      {
        name: "Erwin Smith",
        role: "Supporting • Commander",
        ability: "Long-Distance Scouting Formation",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b46496-Mu86MENd5wNB.png",
        bio: "Charismatic 13th Commander of the Survey Corps willing to gamble everything for humanity's truth.",
      },
      {
        name: "Hange Zoe",
        role: "Supporting • Scientist",
        ability: "Titan Research & Thunder Spears",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b71121-7R7CnQd3lHgt.png",
        bio: "Passionate Titan researcher turned 14th Commander whose curiosity unlocks vital anti-Titan weaponry.",
      },
    ],
  },
  {
    id: 7,
    title: "Hunter X Hunter",
    japaneseTitle: "HUNTER×HUNTER (2011)",
    image: hxh,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/11061-8WkkTZ6duKpq.jpg",
    rating: "9.7",
    year: "2011",
    episodes: "148",
    studio: "MADHOUSE",
    status: "Completed",
    ageRating: "TV-14",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Fantasy"],
    synopsis:
      "Twelve-year-old Gon Freecss leaves Whale Island to take the brutal Hunter Exam in hopes of finding his father Ging, one of the world's greatest Hunters. Along with Killua, Kurapika, and Leorio, Gon discovers the intricate power system of Nen and faces terrifying threats like the Phantom Troupe and Chimera Ants.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Hunter Exam & Zoldyck Family",
        episodes: 26,
        episodeRange: "Ep 1 – 26",
        year: "2011 – 2012",
        studio: "MADHOUSE",
        description:
          "Gon befriends Killua, Kurapika, and Leorio during the deadly Hunter Exam, then travels to Kukuroo Mountain to rescue Killua.",
      },
      {
        seasonNumber: 2,
        title: "Season 2: Heavens Arena",
        episodes: 12,
        episodeRange: "Ep 27 – 38",
        year: "2012",
        studio: "MADHOUSE",
        description:
          "Gon and Killua climb the 251-floor battle tower and learn Nen from Wing before Gon's rematch with Hisoka.",
      },
      {
        seasonNumber: 3,
        title: "Season 3: Yorknew City (Phantom Troupe)",
        episodes: 20,
        episodeRange: "Ep 39 – 58",
        year: "2012",
        studio: "MADHOUSE",
        description:
          "Kurapika hunts the notorious Phantom Troupe during the world's largest underworld auction in Yorknew City.",
      },
      {
        seasonNumber: 4,
        title: "Season 4: Greed Island",
        episodes: 17,
        episodeRange: "Ep 59 – 75",
        year: "2012 – 2013",
        studio: "MADHOUSE",
        description:
          "Gon and Killua enter a Nen-powered video game created by Ging to track clues and battle the ruthless Bomber.",
      },
      {
        seasonNumber: 5,
        title: "Season 5: Chimera Ant Arc",
        episodes: 61,
        episodeRange: "Ep 76 – 136",
        year: "2013 – 2014",
        studio: "MADHOUSE",
        description:
          "Human-eating Chimera Ants evolve rapidly, culminating in Chairman Netero and the Hunters storming King Meruem's palace.",
      },
      {
        seasonNumber: 6,
        title: "Season 6: 13th Hunter Chairman Election",
        episodes: 12,
        episodeRange: "Ep 137 – 148",
        year: "2014",
        studio: "MADHOUSE",
        description:
          "Killua races to save Gon using Alluka's mysterious power while the Zodiacs hold a high-stakes election.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Optional Tip: Hunter x Hunter (1999) Episode 1",
        type: "Optional Intro",
        episodesOrRuntime: "1 Episode (23m)",
        year: "1999",
        recommended: false,
        note: "Optional bonus: The 1999 Episode 1 introduces Kite earlier as in the manga, making a later 2011 arc hit even harder.",
      },
      {
        step: 2,
        title: "Hunter x Hunter (2011) — Complete Series",
        type: "TV Series",
        episodesOrRuntime: "148 Episodes",
        year: "2011 – 2014",
        recommended: true,
        note: "Watch straight from Ep 1 to Ep 148 with zero filler arcs! Note: Ep 13 & Ep 26 are light recap episodes you may skip.",
      },
      {
        step: 3,
        title: "Phantom Rouge & The Last Mission",
        type: "Non-Canon Movies",
        episodesOrRuntime: "2 Movies",
        year: "2013",
        recommended: false,
        note: "Original anime-only movies best watched anytime after Yorknew City (Ep 58) or after finishing Ep 148.",
      },
    ],
    characters: [
      {
        name: "Gon Freecss",
        role: "Main Protagonist",
        ability: "Nen: Enhancer (Jajanken)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b30-lyFExKyDhefc.jpg",
        bio: "Pure-hearted boy with wild instincts whose simple curiosity hides terrifying resolve when pushed to the edge.",
      },
      {
        name: "Killua Zoldyck",
        role: "Deuteragonist",
        ability: "Nen: Transmuter (Godspeed)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b27-Z5O02kQUydpT.jpg",
        bio: "Heir to the elite Zoldyck assassin family who breaks free from conditioning to become Gon's closest friend.",
      },
      {
        name: "Kurapika",
        role: "Main Cast",
        ability: "Nen: Conjurer / Specialist (Chains)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b28-ivA7UGnfE40a.png",
        bio: "Sole survivor of the Scarlet-Eyed Kurta Clan who forged Nen chains specifically to avenge his people.",
      },
      {
        name: "Leorio Paradinight",
        role: "Main Cast",
        ability: "Nen: Emitter (Remote Punch)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b29-RgzoSeKmDYzl.jpg",
        bio: "Fiery aspiring doctor studying to treat impoverished patients free of charge.",
      },
      {
        name: "Hisoka Morow",
        role: "Main Cast • Antagonist",
        ability: "Nen: Transmuter (Bungee Gum)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b31-FZckOuu7L1un.png",
        bio: "Unpredictable magician obsessed with fighting formidable opponents at the peak of their potential.",
      },
      {
        name: "Chrollo Lucilfer",
        role: "Supporting • Phantom Troupe",
        ability: "Nen: Specialist (Skill Hunter)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b58-USOmsz3nursi.jpg",
        bio: "Calm, philosophical leader of the Phantom Troupe capable of stealing and wielding other Nen users' abilities.",
      },
    ],
  },
  {
    id: 8,
    title: "My Hero Academia",
    japaneseTitle: "僕のヒーローアカデミア",
    image: mha,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21459-yeVkolGKdGUV.jpg",
    rating: "9.8",
    year: "2016",
    episodes: "159",
    studio: "Bones",
    status: "Ongoing",
    ageRating: "TV-14",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Comedy"],
    synopsis:
      "In a world where 80% of humanity possesses superpowers called Quirks, Quirkless teenager Izuku Midoriya dreams of becoming a hero. After inheriting the legendary Quirk One For All from his idol All Might, Deku enrolls in U.A. High School to rise against the League of Villains.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: U.A. High & USJ Incident",
        episodes: 13,
        episodeRange: "Ep 1 – 13",
        year: "2016",
        studio: "Bones",
        description:
          "Izuku inherits One For All, enters Class 1-A, and survives the League of Villains' ambush at the USJ.",
      },
      {
        seasonNumber: 2,
        title: "Season 2: Sports Festival & Hero Killer Stain",
        episodes: 25,
        episodeRange: "Ep 14 – 38",
        year: "2017",
        studio: "Bones",
        description:
          "Class 1-A clashes in the U.A. Sports Festival before Deku, Todoroki, and Iida confront Stain in Hosu City.",
      },
      {
        seasonNumber: 3,
        title: "Season 3: Forest Training Camp & Kamino",
        episodes: 25,
        episodeRange: "Ep 39 – 63",
        year: "2018",
        studio: "Bones",
        description:
          "Bakugo is kidnapped by villains, leading to All Might's final clash with All For One at Kamino Ward.",
      },
      {
        seasonNumber: 4,
        title: "Season 4: Shie Hassaikai & School Festival",
        episodes: 25,
        episodeRange: "Ep 64 – 88",
        year: "2019 – 2020",
        studio: "Bones",
        description:
          "Deku and Mirio team up with Nighteye's agency to rescue Eri from Overhaul's Shie Hassaikai syndicate.",
      },
      {
        seasonNumber: 5,
        title: "Season 5: Joint Training & Meta Liberation Army",
        episodes: 25,
        episodeRange: "Ep 89 – 113",
        year: "2021",
        studio: "Bones",
        description:
          "Class 1-A battles Class 1-B as hidden Quirks awaken inside Deku and Shigaraki builds a massive villain army.",
      },
      {
        seasonNumber: 6,
        title: "Season 6: Paranormal Liberation War & Dark Hero",
        episodes: 25,
        episodeRange: "Ep 114 – 138",
        year: "2022 – 2023",
        studio: "Bones",
        description:
          "All-out war erupts between heroes and villains, leaving Japan in chaos while Deku walks the streets alone.",
      },
      {
        seasonNumber: 7,
        title: "Season 7: Star and Stripe & Final War",
        episodes: 21,
        episodeRange: "Ep 139 – 159",
        year: "2024",
        studio: "Bones",
        description:
          "America's No. 1 hero Star and Stripe arrives before the heroes launch a synchronized final stand against Shigaraki and All For One.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Seasons 1 & 2",
        type: "TV Series",
        episodesOrRuntime: "38 Episodes",
        year: "2016 – 2017",
        recommended: true,
        note: "Covers Deku's origin, Sports Festival, Hero Killer Stain, and Final Exams.",
      },
      {
        step: 2,
        title: "My Hero Academia: Two Heroes (Movie 1)",
        type: "Movie",
        episodesOrRuntime: "1h 36m",
        year: "2018",
        recommended: false,
        note: "Set between Season 2 and Season 3 on I-Island; Season 3 Ep 20 serves as a direct tie-in.",
      },
      {
        step: 3,
        title: "Seasons 3 & 4",
        type: "TV Series",
        episodesOrRuntime: "50 Episodes",
        year: "2018 – 2020",
        recommended: true,
        note: "Follows Kamino Ward, Provisional License Exam, Shie Hassaikai, and Endeavor's rise.",
      },
      {
        step: 4,
        title: "Heroes Rising (Movie 2) → Season 5 → World Heroes' Mission (Movie 3)",
        type: "TV + Movies",
        episodesOrRuntime: "25 Eps + 2 Movies",
        year: "2019 – 2021",
        recommended: true,
        note: "Watch Heroes Rising after S4 (or mid-S5), then finish S5 and watch World Heroes' Mission before S6.",
      },
      {
        step: 5,
        title: "Season 6 → You're Next (Movie 4) → Season 7",
        type: "TV + Movie",
        episodesOrRuntime: "46 Eps + 1 Movie",
        year: "2022 – 2024",
        recommended: true,
        note: "Movie 4 takes place right before the Final War in Season 7.",
      },
    ],
    characters: [
      {
        name: "Izuku Midoriya (Deku)",
        role: "Main Protagonist",
        ability: "One For All (Multiple Quirks)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b89028-8w1I9o1ISHMg.png",
        bio: "Analytical notebook-keeper born Quirkless who inherits All Might's torch to become a symbol who saves everyone.",
      },
      {
        name: "Katsuki Bakugo",
        role: "Deuteragonist",
        ability: "Explosion",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b88892-bdOha3lNcaN6.png",
        bio: "Fiercely competitive prodigy whose nitroglycerin sweat powers explosive aerial combat.",
      },
      {
        name: "All Might (Toshinori Yagi)",
        role: "Main Cast • Mentor",
        ability: "One For All (Former No. 1 Hero)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b89224-K6KEuQAuYKzq.jpg",
        bio: "The smiling Symbol of Peace whose unwavering heroism inspired an entire generation.",
      },
      {
        name: "Shoto Todoroki",
        role: "Supporting • Class 1-A",
        ability: "Half-Cold Half-Hot",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b89220-KNBwaVFAR8FD.png",
        bio: "Son of Endeavor who overcomes family trauma to master both ice and flame in harmony.",
      },
      {
        name: "Ochako Uraraka",
        role: "Main Cast",
        ability: "Zero Gravity",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b89221-gSF2a4gPbG4m.png",
        bio: "Warm-hearted hero student specializing in Gunhead Martial Arts and anti-gravity rescues.",
      },
      {
        name: "Shota Aizawa (Eraser Head)",
        role: "Supporting • Homeroom Teacher",
        ability: "Erasure & Capture Scarf",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b89225-XBgvUhI9naVI.png",
        bio: "Sleep-deprived Class 1-A teacher who cancels opponents' Quirks with a single gaze.",
      },
    ],
  },
  {
    id: 9,
    title: "Dragon Ball Z",
    japaneseTitle: "ドラゴンボールZ",
    image: dragonBall,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/813-03ZLvWJgR6Wd.jpg",
    rating: "9.6",
    year: "1989",
    episodes: "291",
    studio: "Toei Animation",
    status: "Completed",
    ageRating: "TV-PG",
    audio: "Sub & Dub",
    genres: ["Action", "Adventure", "Comedy", "Fantasy", "Supernatural"],
    synopsis:
      "Five years after winning the World Martial Arts Tournament, Son Goku learns of his Saiyan heritage when ruthless alien warriors descend on Earth. Alongside his son Gohan, rival Vegeta, and the Z Fighters, Goku defends the universe against galactic tyrants like Frieza, Cell, and Majin Buu.",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Saiyan Saga",
        episodes: 35,
        episodeRange: "Ep 1 – 35",
        year: "1989 – 1990",
        studio: "Toei Animation",
        description:
          "Raditz reveals Goku's Saiyan origins before Vegeta and Nappa invade Earth, pushing Goku to master the Kaio-ken.",
      },
      {
        seasonNumber: 2,
        title: "Season 2: Namek & Ginyu Force Saga",
        episodes: 39,
        episodeRange: "Ep 36 – 74",
        year: "1990 – 1991",
        studio: "Toei Animation",
        description:
          "Gohan, Krillin, and Bulma travel to Planet Namek to gather the Dragon Balls while evading Vegeta and the Ginyu Force.",
      },
      {
        seasonNumber: 3,
        title: "Season 3: Frieza Saga",
        episodes: 33,
        episodeRange: "Ep 75 – 107",
        year: "1991",
        studio: "Toei Animation",
        description:
          "The Z Fighters clash with Emperor Frieza on a crumbling Namek until Goku awakens the legendary Super Saiyan form.",
      },
      {
        seasonNumber: 4,
        title: "Season 4: Trunks & Androids Saga",
        episodes: 32,
        episodeRange: "Ep 108 – 139",
        year: "1991 – 1992",
        studio: "Toei Animation",
        description:
          "Future Trunks arrives from a ruined timeline to warn of Red Ribbon Androids 17 and 18.",
      },
      {
        seasonNumber: 5,
        title: "Season 5: Cell Saga",
        episodes: 26,
        episodeRange: "Ep 140 – 165",
        year: "1992",
        studio: "Toei Animation",
        description:
          "Bio-engineered horror Cell absorbs the Androids to reach his Perfect Form and challenges Earth's champions.",
      },
      {
        seasonNumber: 6,
        title: "Season 6: Cell Games Saga",
        episodes: 29,
        episodeRange: "Ep 166 – 194",
        year: "1992 – 1993",
        studio: "Toei Animation",
        description:
          "Gohan unleashes Super Saiyan 2 during the Cell Games in one of anime's most iconic Father-Son Kamehameha moments.",
      },
      {
        seasonNumber: 7,
        title: "Season 7: Great Saiyaman & World Tournament",
        episodes: 25,
        episodeRange: "Ep 195 – 219",
        year: "1993 – 1994",
        studio: "Toei Animation",
        description:
          "Seven years later, teenage Gohan protects Satan City before Goku returns for one day at the 25th Tenkaichi Budokai.",
      },
      {
        seasonNumber: 8,
        title: "Season 8: Babidi & Majin Buu Saga",
        episodes: 34,
        episodeRange: "Ep 220 – 253",
        year: "1994 – 1995",
        studio: "Toei Animation",
        description:
          "Wizard Babidi awakens Majin Buu, prompting Vegeta's heartbreaking sacrifice and Goku's Super Saiyan 3 debut.",
      },
      {
        seasonNumber: 9,
        title: "Season 9: Fusion & Kid Buu Saga",
        episodes: 38,
        episodeRange: "Ep 254 – 291",
        year: "1995 – 1996",
        studio: "Toei Animation",
        description:
          "Gotenks, Vegito, and a universal Spirit Bomb on the Sacred World of the Kais bring Dragon Ball Z to a triumphant close.",
      },
    ],
    watchOrder: [
      {
        step: 1,
        title: "Dragon Ball (Original Series)",
        type: "Prequel Series",
        episodesOrRuntime: "153 Episodes",
        year: "1986 – 1989",
        recommended: true,
        note: "Follows young Goku, Bulma, and Krillin before DBZ—introduces Master Roshi, Piccolo, and the Dragon Balls.",
      },
      {
        step: 2,
        title: "Dragon Ball Z (or DBZ Kai)",
        type: "TV Series",
        episodesOrRuntime: "291 Eps (or 167 Eps Kai)",
        year: "1989 – 1996",
        recommended: true,
        note: "Watch all 9 DBZ sagas for the classic soundtrack, or choose Dragon Ball Z Kai for tighter, filler-free manga pacing.",
      },
      {
        step: 3,
        title: "Dragon Ball Super",
        type: "Canon Sequel",
        episodesOrRuntime: "131 Episodes",
        year: "2015 – 2018",
        recommended: true,
        note: "Direct canon continuation after Majin Buu—introduces Beerus, Super Saiyan God/Blue, Goku Black, and the Tournament of Power.",
      },
      {
        step: 4,
        title: "Dragon Ball Super: Broly → Super Hero",
        type: "Canon Movies",
        episodesOrRuntime: "2 Feature Films",
        year: "2018 & 2022",
        recommended: true,
        note: "Continues right after Episode 131 of Dragon Ball Super.",
      },
    ],
    characters: [
      {
        name: "Son Goku",
        role: "Main Protagonist",
        ability: "Kamehameha, Kaio-ken & Super Saiyan",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/246-wsRRr6z1kii8.png",
        bio: "Cheerful Saiyan raised on Earth whose endless love for martial arts pushes him past every mortal limit.",
      },
      {
        name: "Vegeta",
        role: "Deuteragonist",
        ability: "Galick Gun & Final Flash",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b913-NIFkKazWM8VO.png",
        bio: "Proud Prince of all Saiyans who evolves from ruthless invader into Earth's fiercest protector.",
      },
      {
        name: "Son Gohan",
        role: "Main Cast",
        ability: "Super Saiyan 2 & Ultimate Gohan",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b2093-kdFZhqcNSsqW.png",
        bio: "Goku's scholarly eldest son carrying explosive hidden potential unleashed in Earth's darkest hours.",
      },
      {
        name: "Piccolo",
        role: "Main Cast • Mentor",
        ability: "Special Beam Cannon & Regeneration",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b914-KuS8AWjqBrqa.jpg",
        bio: "Wise Namekian strategist who transforms from Goku's mortal enemy into Gohan's trusted mentor.",
      },
      {
        name: "Future Trunks",
        role: "Supporting • Time Traveler",
        ability: "Burning Attack & Broadsword",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b2707-YKWmn4q87oF8.png",
        bio: "Vegeta and Bulma's son from an apocalyptic future who travels back to save Goku's timeline.",
      },
      {
        name: "Krillin",
        role: "Main Cast",
        ability: "Destructo Disc (Kienzan)",
        image:
          "https://s4.anilist.co/file/anilistcdn/character/large/b2159-qtEuMYyOUkwY.jpg",
        bio: "Goku's lifelong best friend and the strongest pure Earthling martial artist in the Z Fighters.",
      },
    ],
  },
];

export const faqData = [
  {
    question: "What is ANIFLIX?",
    answer:
      "ANIFLIX is a premium streaming service designed specifically for anime fans. It offers an extensive library of anime movies, TV series, simulcasts straight from Japan, and exclusive original content. You can watch as much as you want, whenever you want, without a single commercial.",
  },
  {
    question: "How much does ANIFLIX cost?",
    answer:
      "Watch ANIFLIX on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
  },
  {
    question: "Where can I watch?",
    answer:
      "Watch anywhere, anytime. Sign in with your ANIFLIX account to watch instantly on the web at aniflix.com from your personal computer or on any internet-connected device that offers the ANIFLIX app.",
  },
  {
    question: "How do I cancel?",
    answer:
      "ANIFLIX is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
  },
  {
    question: "What can I watch on ANIFLIX?",
    answer:
      "ANIFLIX has an extensive library of anime feature films, classic series, modern simulcasts, action-packed adventures, romance, sci-fi, and exclusive original productions. There's always something new to discover!",
  },
];
