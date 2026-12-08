/* =========================================
   Foysal Raja - 3D Game Zone Database (22 Games)
   ========================================= */

const GAMES_DB = [
  // ============ RACING & DRIFT ============
  {
    id: "drift-king",
    title: "Drift King 3D",
    category: "racing",
    categoryLabel: "Racing & Drift",
    badge: "HOT",
    badgeType: "popular",
    icon: "🏎️",
    gradient: "linear-gradient(135deg, #0f172a, #0284c7)",
    mode: "Solo & Multiplayer",
    desc: "১০টি স্পোর্টস কার, ৬টি ম্যাপ, ফুল গ্যারেজ টিউনিং আর রিয়ালিস্টিক ড্রিফট স্মোকসহ 3D মাল্টিপ্লেয়ার ড্রিফটিং।",
    url: "https://www.onlinegames.io/games/2024/unity/drift-king/index.html",
    controls: [
      { key: "W A S D / Arrows", action: "ড্রাইভ ও ড্রিফট" },
      { key: "Space", action: "হ্যান্ডব্রেক" },
      { key: "C", action: "ক্যামেরা ভিউ বদলানো" },
      { key: "M", action: "রিয়ারভিউ মিরর" },
      { key: "R", action: "কার রিসেট" }
    ]
  },
  {
    id: "burnout-city",
    title: "Burnout City 3D",
    category: "racing",
    categoryLabel: "Racing & Drift",
    badge: "3D PRO",
    badgeType: "new",
    icon: "🔥",
    gradient: "linear-gradient(135deg, #1e1b4b, #e11d48)",
    mode: "5 Game Modes",
    desc: "মিডনাইট সিটিতে ১১টি কাস্টমাইজেবল গাড়ি, নিয়ন আন্ডারগ্লো, পুলিশ চেজ ও রেস মোড।",
    url: "https://cloud.onlinegames.io/games/2024/unity/burnout-city/index-og.html",
    controls: [
      { key: "W A S D / Arrows", action: "ড্রাইভিং" },
      { key: "Space", action: "হ্যান্ডব্রেক ড্রিফট" },
      { key: "Shift", action: "নাইট্রো বুস্ট" },
      { key: "C", action: "ক্যামেরা অ্যাঙ্গেল" }
    ]
  },
  {
    id: "super-car-driving",
    title: "Super Car Driving",
    category: "racing",
    categoryLabel: "Racing & Drift",
    badge: "3D",
    badgeType: "new",
    icon: "🏁",
    gradient: "linear-gradient(135deg, #064e3b, #00d4ff)",
    mode: "Stunt • Park • Free Roam",
    desc: "১৩টি সুপারকার (Ferrari, Lamborghini স্টাইল), ৪টি ক্যামেরা মোড ও ওপেন-ওয়ার্ল্ড স্টান্ট চ্যালেঞ্জ।",
    url: "https://cloud.onlinegames.io/games/2024/unity2/super-car-driving/index-og.html",
    controls: [
      { key: "W A S D / Arrows", action: "গাড়ি চালানো" },
      { key: "Space", action: "হ্যান্ডব্রেক" },
      { key: "C", action: "৪টি ক্যামেরা মোড" },
      { key: "B", action: "পেছনে তাকানো" }
    ]
  },
  {
    id: "highway-traffic",
    title: "Highway Traffic 3D",
    category: "racing",
    categoryLabel: "Racing & Drift",
    badge: "POPULAR",
    badgeType: "popular",
    icon: "🛣️",
    gradient: "linear-gradient(135deg, #1e293b, #f59e0b)",
    mode: "4 Modes + Weather",
    desc: "সানি, রেইনি ও নাইট ওয়েদারে হাই-স্পিড হাইওয়ে ট্রাফিক কাটিয়ে কম্বো স্কোর গড়ার 3D গেম।",
    url: "https://www.onlinegames.io/games/2022/unity/highway-traffic/index.html",
    controls: [
      { key: "W / Up", action: "অ্যাক্সেলারেট" },
      { key: "A D / Left Right", action: "স্টিয়ারিং" },
      { key: "Shift / F", action: "স্পিড বুস্ট" },
      { key: "Space", action: "হ্যান্ডব্রেক" }
    ]
  },
  {
    id: "mini-cars-racing",
    title: "Mini Cars Racing 3D",
    category: "racing",
    categoryLabel: "Racing & Drift",
    badge: "2 PLAYER",
    badgeType: "player",
    icon: "🚙",
    gradient: "linear-gradient(135deg, #312e81, #ec4899)",
    mode: "Solo & 2P Split",
    desc: "একই কীবোর্ডে বন্ধুর সাথে ২ প্লেয়ার বা সলো 3D আর্কেড রেসিং—ব্রিজ, মরুভূমি আর আইল্যান্ড ট্র্যাকে।",
    url: "https://cloud.onlinegames.io/games/2021/unity/mini-cars-racing/index-og.html",
    controls: [
      { key: "W A S D", action: "প্লেয়ার ১ ড্রাইভ" },
      { key: "Arrow Keys", action: "প্লেয়ার ২ ড্রাইভ" },
      { key: "C / Numpad 1", action: "রিস্পন কার" }
    ]
  },

  // ============ BIKE & STUNT ============
  {
    id: "highway-moto",
    title: "Highway Moto 3D",
    category: "bike",
    categoryLabel: "Bike & Stunt",
    badge: "HOT",
    badgeType: "popular",
    icon: "🏍️",
    gradient: "linear-gradient(135deg, #111827, #ef4444)",
    mode: "3 Highway Modes",
    desc: "হাইওয়েতে ব্যস্ত ট্রাফিকের ফাঁক গলে হুইলি (Wheelie) আর নিয়ার-মিস স্টান্ট করে বাইক রাইডিং।",
    url: "https://cloud.onlinegames.io/games/2024/unity/highway-moto/index-og.html",
    controls: [
      { key: "W / Up", action: "থ্রটল (স্পিড)" },
      { key: "A D / Arrows", action: "লেন চেঞ্জ" },
      { key: "Left Shift", action: "হুইলি (Wheelie)" },
      { key: "Space", action: "হর্ন বাজানো" }
    ]
  },
  {
    id: "motorbike-stunt",
    title: "Motorbike Stunt Simulator",
    category: "bike",
    categoryLabel: "Bike & Stunt",
    badge: "8 BIKES",
    badgeType: "new",
    icon: "🔥",
    gradient: "linear-gradient(135deg, #0c4a6e, #8b5cf6)",
    mode: "4 Stunt Arenas",
    desc: "৮টি আনলকড মোটরবাইক (পুলিশ বাইকসহ) আর ৪টি বিশাল র‍্যাম্প অ্যারেনায় ফ্লিপ ও এয়ার স্টান্ট।",
    url: "https://cloud.onlinegames.io/games/2021/unity/motorbike-stunt-simulator/index-og.html",
    controls: [
      { key: "W A S D / Arrows", action: "বাইক কন্ট্রোল" },
      { key: "Shift", action: "নাইট্রো বুস্ট" },
      { key: "1 - 8", action: "বাইক মডেল বদলানো" },
      { key: "C / G", action: "ক্যামেরা / বাইক রিসেট" }
    ]
  },

  // ============ FPS & SHOOTING ============
  {
    id: "masked-special-forces",
    title: "Masked Special Forces",
    category: "fps",
    categoryLabel: "FPS & Shooting",
    badge: "MULTIPLAYER",
    badgeType: "popular",
    icon: "🎯",
    gradient: "linear-gradient(135deg, #0f172a, #10b981)",
    mode: "6 PvP Modes",
    desc: "টিম ডেথম্যাচ, ব্যাটল রয়্যাল, গান গেম ও কাস্টম লোডআউটসহ প্রো-লেভেল 3D মাল্টিপ্লেয়ার FPS।",
    url: "https://www.onlinegames.io/games/2022/unity2/masked-special-forces/index.html",
    controls: [
      { key: "W A S D", action: "মুভমেন্ট" },
      { key: "Mouse Left / Right", action: "ফায়ার / এইম" },
      { key: "Shift / Q", action: "দৌড়ানো / স্লাইড" },
      { key: "R / 1-3", action: "রিলোড / গান সুইচ" },
      { key: "G / H", action: "ডিনামাইট / মেডকিট" }
    ]
  },
  {
    id: "fps-strike",
    title: "FPS Strike 3D",
    category: "fps",
    categoryLabel: "FPS & Shooting",
    badge: "3D FPS",
    badgeType: "popular",
    icon: "🔫",
    gradient: "linear-gradient(135deg, #1f2937, #f97316)",
    mode: "FFA & Team Match",
    desc: "Dust, Aztec ও Ice World ম্যাপে কাউন্টার-স্ট্রাইক স্টাইল ফাস্ট-পেসড 3D শ্যুটিং ব্যাটল।",
    url: "https://cloud.onlinegames.io/games/2024/unity2/fps-strike/index-og.html",
    controls: [
      { key: "W A S D", action: "মুভ করা" },
      { key: "Left / Right Click", action: "শুট / স্কোপ" },
      { key: "B", action: "ওয়েপন শপ" },
      { key: "R / C / Space", action: "রিলোড / ক্রাউচ / জাম্প" }
    ]
  },
  {
    id: "crazy-strike-force",
    title: "Crazy Strike Force",
    category: "fps",
    categoryLabel: "FPS & Shooting",
    badge: "ACTION",
    badgeType: "new",
    icon: "💥",
    gradient: "linear-gradient(135deg, #3b0764, #06b6d4)",
    mode: "3D Arena Shooter",
    desc: "হাই-অ্যাকশন 3D শ্যুটার—ভারী অস্ত্র, গ্রেনেড ও র‍্যাপিড ফায়ারফাইটের জন্য পারফেক্ট।",
    url: "https://www.onlinegames.io/games/2023/unity/crazy-strike-force/index.html",
    controls: [
      { key: "W A S D", action: "মুভমেন্ট" },
      { key: "Mouse", action: "এইম ও ফায়ার" },
      { key: "Space / Shift", action: "জাম্প / স্প্রিন্ট" },
      { key: "1 - 4 / R", action: "ওয়েপন / রিলোড" }
    ]
  },
  {
    id: "kawaii-shooter",
    title: "Kawaii Shooter 3D",
    category: "fps",
    categoryLabel: "FPS & Shooting",
    badge: "3D ARENA",
    badgeType: "player",
    icon: "⚡",
    gradient: "linear-gradient(135deg, #831843, #6366f1)",
    mode: "Stylized Combat",
    desc: "রঙিন 3D অ্যানিমে-স্টাইল অ্যারেনায় ফাস্ট শ্যুটিং ও অ্যাকশন ব্যাটল।",
    url: "https://cloud.onlinegames.io/games/2024/unity/kawaii-shooter/index-og.html",
    controls: [
      { key: "W A S D", action: "মুভমেন্ট" },
      { key: "Mouse", action: "লুক ও শ্যুট" },
      { key: "Space", action: "জাম্প" },
      { key: "R", action: "রিলোড" }
    ]
  },

  // ============ OPEN WORLD & GTA ============
  {
    id: "gta-simulator",
    title: "GTA Simulator 3D",
    category: "openworld",
    categoryLabel: "Open World",
    badge: "OPEN WORLD",
    badgeType: "popular",
    icon: "🌆",
    gradient: "linear-gradient(135deg, #1e1b4b, #f59e0b)",
    mode: "Free Roam City",
    desc: "বিশাল 3D ক্রাইম সিটিতে গাড়ি চালানো, মিশন কমপ্লিট করা আর ফ্রি রোমিং অ্যাকশন।",
    url: "https://www.onlinegames.io/games/2023/unity2/gta-simulator/index.html",
    controls: [
      { key: "W A S D", action: "হাঁটা / ড্রাইভ" },
      { key: "F", action: "গাড়িতে ওঠা/নামা" },
      { key: "Mouse", action: "ক্যামেরা ও অ্যাটাক" },
      { key: "Space / Shift", action: "জাম্প / স্প্রিন্ট" }
    ]
  },
  {
    id: "stickman-gta-city",
    title: "Stickman GTA City",
    category: "openworld",
    categoryLabel: "Open World",
    badge: "SANDBOX",
    badgeType: "popular",
    icon: "🚁",
    gradient: "linear-gradient(135deg, #064e3b, #eab308)",
    mode: "Tanks • Jetpacks • Cars",
    desc: "ইন-গেম ফোন দিয়ে ট্যাংক, হেলিকপ্টার, জেটপ্যাক স্পন করে ওপেন-ওয়ার্ল্ড মাফিয়া মিশন খেলো।",
    url: "https://cloud.onlinegames.io/games/2024/unity3/stickman-gta-city/index-og.html",
    controls: [
      { key: "W A S D", action: "মুভ ও ড্রাইভ" },
      { key: "F", action: "গাড়ি / ট্যাংক এন্ট্রি" },
      { key: "Right Click / Ctrl", action: "ফায়ার" },
      { key: "Z / Q", action: "এইম / গান চেঞ্জ" }
    ]
  },

  // ============ SIM & STRATEGY ============
  {
    id: "real-flight-simulator",
    title: "Real Flight Simulator",
    category: "sim",
    categoryLabel: "Sim & Strategy",
    badge: "SIMULATOR",
    badgeType: "new",
    icon: "✈️",
    gradient: "linear-gradient(135deg, #0c4a6e, #38bdf8)",
    mode: "Realistic Aviation",
    desc: "টেক-অফ, মিড-এয়ার ক্রুজ আর স্মুথ ল্যান্ডিংসহ রিয়ালিস্টিক 3D এয়ারপ্লেন ফ্লাইট সিমুলেটর।",
    url: "https://cloud.onlinegames.io/games/2023/unity2/real-flight-simulator/index.html",
    controls: [
      { key: "Shift / Ctrl", action: "থ্রটল বাড়ানো / কমানো" },
      { key: "W / S", action: "পিচ ডাউন / আপ (ক্লাইম্ব)" },
      { key: "A / D", action: "রোল লেফট / রাইট" },
      { key: "Q / E", action: "রাডার কন্ট্রোল" }
    ]
  },
  {
    id: "kingdom-battle-3d",
    title: "Kingdom Battle 3D",
    category: "sim",
    categoryLabel: "Sim & Strategy",
    badge: "STRATEGY",
    badgeType: "new",
    icon: "⚔️",
    gradient: "linear-gradient(135deg, #451a03, #f59e0b)",
    mode: "Campaign & PvP",
    desc: "তলোয়ারধারী, তীরন্দাজ, অশ্বারোহী ও হিরো সাজিয়ে বিশাল 3D যুদ্ধক্ষেত্রে আর্মি কমান্ড করো।",
    url: "https://cloud.onlinegames.io/games/2025/unity2/kingdom-battle-3d/index-og.html",
    controls: [
      { key: "Mouse Click", action: "সৈন্য মোতায়েন ও আপগ্রেড" },
      { key: "Mouse Scroll", action: "জুম ইন / আউট" },
      { key: "W A S D / Arrows", action: "ব্যাটলফিল্ড ক্যামেরা" }
    ]
  },
  {
    id: "voxel-world",
    title: "Voxel World 3D",
    category: "sim",
    categoryLabel: "Sim & Strategy",
    badge: "SANDBOX",
    badgeType: "player",
    icon: "🧱",
    gradient: "linear-gradient(135deg, #14532d, #22c55e)",
    mode: "3D Block Crafting",
    desc: "মাইনক্রাফট স্টাইল 3D ভক্সেল ওয়ার্ল্ডে এক্সপ্লোর, ব্লক মাইনিং আর নিজের স্থাপনা তৈরি করো।",
    url: "https://cloud.onlinegames.io/games/2025/unity/voxel-world/index-og.html",
    controls: [
      { key: "W A S D", action: "চলাফেরা" },
      { key: "Left / Right Click", action: "ব্লক ভাঙা / বসানো" },
      { key: "Space", action: "জাম্প" },
      { key: "1 - 9", action: "ইনভেন্টরি স্লট" }
    ]
  },

  // ============ ACTION & ARCADE 3D ============
  {
    id: "99-nights-forest",
    title: "99 Nights in the Forest",
    category: "arcade",
    categoryLabel: "Action & Arcade 3D",
    badge: "NEW 2026",
    badgeType: "new",
    icon: "🌲",
    gradient: "linear-gradient(135deg, #020617, #0d9488)",
    mode: "3D Survival",
    desc: "রহস্যময় গভীর 3D জঙ্গলে রিসোর্স সংগ্রহ করে রাতের বিপদ থেকে সারভাইভ করার থ্রিলিং অ্যাডভেঞ্চার।",
    url: "https://cloud.onlinegames.io/games/2026/unity/99-nights-in-the-forest-survival/game.html",
    controls: [
      { key: "W A S D", action: "মুভমেন্ট" },
      { key: "Mouse", action: "চারপাশে দেখা ও ইন্টারঅ্যাক্ট" },
      { key: "E / F", action: "আইটেম কালেক্ট" },
      { key: "Shift", action: "দৌড়ানো" }
    ]
  },
  {
    id: "monster-survivors",
    title: "Monster Survivors 3D",
    category: "arcade",
    categoryLabel: "Action & Arcade 3D",
    badge: "SURVIVAL",
    badgeType: "popular",
    icon: "👾",
    gradient: "linear-gradient(135deg, #4c0519, #9333ea)",
    mode: "Wave Action",
    desc: "অবিরাম মনস্টার ওয়েভের মাঝে অটো-অ্যাটাক ও স্পেশাল পাওয়ার আপগ্রেড নিয়ে টিকে থাকার 3D ব্যাটল।",
    url: "https://cloud.onlinegames.io/games/2025/unity/monster-survivors/index-og.html",
    controls: [
      { key: "W A S D / Arrows", action: "ক্যারেক্টার মুভ ও ডজ" },
      { key: "Mouse", action: "পাওয়ার-আপ সিলেক্ট" }
    ]
  },
  {
    id: "geometry-dart-3d",
    title: "Geometry Dart 3D",
    category: "arcade",
    categoryLabel: "Action & Arcade 3D",
    badge: "2 PLAYER",
    badgeType: "player",
    icon: "🚀",
    gradient: "linear-gradient(135deg, #0f172a, #00d4ff)",
    mode: "Classic • Endless • 2P",
    desc: "নিয়ন 3D টানেলের ভেতর হাই-স্পিড স্পাইক কাটিয়ে শিপ চালানো—কাস্টম ট্রেইল আর ২ প্লেয়ার মোডসহ।",
    url: "https://cloud.onlinegames.io/games/2026/unity/geometry-dart-3d/game.html",
    controls: [
      { key: "Mouse Click / Space", action: "প্লেয়ার ১ ডিরেকশন চেঞ্জ" },
      { key: "Up Arrow", action: "প্লেয়ার ২ ডিরেকশন চেঞ্জ" }
    ]
  },
  {
    id: "mystery-hunt",
    title: "Mystery Hunt 3D",
    category: "arcade",
    categoryLabel: "Action & Arcade 3D",
    badge: "NEW 2026",
    badgeType: "new",
    icon: "🕵️",
    gradient: "linear-gradient(135deg, #1e1b4b, #7c3aed)",
    mode: "3D Combat Arena",
    desc: "মিস্ট্রি ও অ্যাকশন কমব্যাটের মিশেলে আধুনিক 3D অ্যারেনা গেম।",
    url: "https://cloud.onlinegames.io/games/2026/galatrix/mystery-hunt/game.html",
    controls: [
      { key: "W A S D", action: "মুভমেন্ট" },
      { key: "Mouse", action: "এইম ও অ্যাকশন" },
      { key: "Space", action: "জাম্প" }
    ]
  },
  {
    id: "crazy-cattle-3d",
    title: "Crazy Cattle 3D",
    category: "arcade",
    categoryLabel: "Action & Arcade 3D",
    badge: "PHYSICS",
    badgeType: "popular",
    icon: "🐑",
    gradient: "linear-gradient(135deg, #14532d, #0ea5e9)",
    mode: "3D Ragdoll Arena",
    desc: "মজাদার 3D র‍্যাগডল ফিজিক্স ব্যাটল রয়্যাল—প্রতিপক্ষকে ধাক্কা দিয়ে অ্যারেনা থেকে ফেলে দাও।",
    url: "https://cloud.onlinegames.io/games/2025/unity3/crazy-cattle-3d/index-og.html",
    controls: [
      { key: "W A S D / Arrows", action: "মুভ ও টার্ন" },
      { key: "Space", action: "ড্যাশ / হিট" }
    ]
  },
  {
    id: "cross-the-road-3d",
    title: "Cross the Road 3D",
    category: "arcade",
    categoryLabel: "Action & Arcade 3D",
    badge: "CLASSIC 3D",
    badgeType: "new",
    icon: "🐤",
    gradient: "linear-gradient(135deg, #065f46, #34d399)",
    mode: "Endless 3D Hopper",
    desc: "ব্যস্ত 3D রাস্তা, রেললাইন আর নদী পার হয়ে সর্বোচ্চ স্কোর গড়ার স্মুথ এন্ডলেস আর্কেড।",
    url: "https://www.onlinegames.io/games/2023/unity/cross-the-road/index.html",
    controls: [
      { key: "W A S D / Arrows", action: "সামনে / পাশে লাফানো" },
      { key: "Mouse Click / Tap", action: "কুইক হপ" }
    ]
  }
];

