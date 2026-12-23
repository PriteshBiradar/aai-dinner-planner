// 100% Free, Offline-Capable Maharashtrian Dinner AI Engine
// Understands English, Hinglish, and Marathi (Devanagari & Roman) keywords with zero API cost.

const KEYWORD_SYNONYMS = {
  quick: [
    "quick", "fast", "jhatpat", "patkan", "15", "20", "easy", "tired", "lazy", "simple",
    "झटपट", "पटकन", "लवकर", "सोपं", "सोपे", "वेळ नाही", "कमी वेळ", "१५", "२०"
  ],
  light: [
    "light", "halka", "soft", "digest", "sick", "stomach", "diet",
    "हलकं", "हलके", "साधं", "साधे", "पचायला हलकं", "पोटाला हलकं"
  ],
  spicy: [
    "spicy", "tikhat", "hot", "masaledar", "chatpata", "kolhapuri", "teekha", "zanzanit",
    "झणझणीत", "तिखट", "चमचमीत", "कोल्हापुरी"
  ],
  mild: [
    "mild", "sweet", "kids", "children", "non-spicy", "less spicy", "goad",
    "कमी तिखट", "गोड", "मुलांसाठी", "सौम्य"
  ],
  upvas: [
    "upvas", "fast", "fasting", "ekadashi", "vrat", "sabudana",
    "उपवास", "उपास", "एकादशी", "साबुदाणा", "फराळ"
  ],
  festive: [
    "festive", "special", "guest", "guests", "party", "weekend", "sunday", "san",
    "सण", "खास", "पाहुणे", "रविवार", "स्पेशल"
  ],
  healthy: [
    "healthy", "protein", "iron", "greens", "sprouts", "nutritious", "diet",
    "पौष्टिक", "हेल्दी", "प्रोटीन", "पालेभाजी", "कडधान्य", "मोड"
  ],
  winter: [
    "winter", "cold", "thandi", "rain", "monsoon", "paus",
    "थंडी", "पाऊस", "पावसाळा", "गरमागरम", "गरम"
  ],
  comfort: [
    "comfort", "homely", "gharghuti", "warm", "cozy", "dal", "varan",
    "घरगुती", "वरण", "भात", "साधं जेवण"
  ],
  "gluten-free": [
    "gluten", "no wheat", "bhakri", "jowar", "bajra",
    "भाकरी", "ज्वारी", "बाजरी"
  ],
  // Ingredient synonyms (English + Roman Marathi + Devanagari)
  bhendi: ["bhendi", "bhindi", "okra", "ladyfinger", "भेंडी", "भेंडीची"],
  brinjal: ["brinjal", "vangi", "vangyache", "baingan", "eggplant", "वांगी", "वांगे", "वांगं", "भरीत", "भरली वांगी"],
  potato: ["potato", "batata", "aloo", "बटाटा", "बटाटे", "बटाट्याची"],
  besan: ["besan", "pithla", "zunka", "gram flour", "बेसन", "पिठलं", "पिठले", "झुणका"],
  matki: ["matki", "sprouts", "usal", "misal", "मटकी", "मटकीची", "उसळ", "मिसळ"],
  methi: ["methi", "fenugreek", "greens", "palak", "मेथी", "मेथीची", "पालेभाजी"],
  rice: ["rice", "bhaat", "pulao", "khichdi", "भात", "तांदूळ", "मसाले भात", "खिचडी"],
  dal: ["dal", "varan", "amti", "toor", "डाळ", "तूर डाळ", "वरण", "आमटी", "कटाची आमटी"],
  poha: ["poha", "pohe", "पोहे", "कांदा पोहे"],
  thalipeeth: ["thalipeeth", "bhajani", "थालीपीठ", "भाजणी"],
  puran: ["puran", "poli", "jaggery", "पुरणपोळी", "पुरण", "गूळ"]
};

const INGREDIENT_ALIASES = {
  bhendi: ["bhendi"],
  brinjal: ["brinjal", "baby brinjal", "large brinjal"],
  potato: ["potato"],
  besan: ["besan"],
  matki: ["matki", "sprouted matki"],
  methi: ["fenugreek leaves"],
  rice: ["rice"],
  dal: ["toor dal", "chana dal", "moong dal"],
  poha: ["poha"],
  thalipeeth: ["thalipeeth bhajani"],
  puran: ["chana dal", "jaggery"]
};

function normalizeQuery(text) {
  // Keep ASCII letters, digits, spaces, hyphens, and Devanagari block (\u0900-\u097F)
  return text.toLowerCase().replace(/[^a-z0-9\u0900-\u097F\s-]/g, " ").replace(/\s+/g, " ").trim();
}

function extractMatchedConcepts(query) {
  const norm = normalizeQuery(query);
  const words = norm ? norm.split(/\s+/) : [];
  const matched = new Set();

  for (const [concept, synonyms] of Object.entries(KEYWORD_SYNONYMS)) {
    for (const syn of synonyms) {
      if (norm.includes(syn.toLowerCase())) {
        matched.add(concept);
      }
    }
  }
  return { norm, words, matched };
}

function scoreDish(dish, { norm, words, matched }) {
  let score = 0;
  const reasons = [];

  if (norm && (dish.name.toLowerCase().includes(norm) || dish.marathi.includes(norm))) {
    score += 12;
    reasons.push("matches your request");
  }

  for (const tag of dish.tags) {
    if (matched.has(tag) || words.includes(tag)) {
      score += 4;
      reasons.push(tag);
    }
  }

  for (const ing of dish.ingredients) {
    const ingLower = ing.toLowerCase();
    for (const w of words) {
      if (w.length > 2 && ingLower.includes(w)) {
        score += 5;
        reasons.push(`uses ${ing}`);
      }
    }
    for (const concept of matched) {
      const aliases = INGREDIENT_ALIASES[concept] || [concept];
      if (aliases.some((alias) => ingLower.includes(alias))) {
        score += 5;
        reasons.push(`uses ${ing}`);
      }
    }
  }

  if (matched.has("spicy") && dish.spice.toLowerCase().includes("spicy")) {
    score += 3;
    reasons.push("spicy & flavorful");
  }
  if (matched.has("mild") && dish.spice.toLowerCase().includes("mild")) {
    score += 3;
    reasons.push("mild & family-friendly");
  }

  if (matched.has("quick") && dish.prepTime <= 25) {
    score += 4;
    reasons.push(`ready in ${dish.prepTime} mins`);
  }

  return { dish, score, reasons: [...new Set(reasons)] };
}

function askAaiAI(userQuery, activeFilters = {}) {
  const lang = activeFilters.lang || "mr";
  const queryInfo = extractMatchedConcepts(userQuery || "");

  let pool = activeFilters.pool || MAHARASHTRIAN_DISHES;
  let candidates = pool.map((d) => scoreDish(d, queryInfo));

  if (activeFilters.maxTime) {
    candidates = candidates.filter((c) => c.dish.prepTime <= activeFilters.maxTime);
  }
  if (activeFilters.tag) {
    candidates = candidates.filter((c) => c.dish.tags.includes(activeFilters.tag));
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Math.random() - 0.5;
  });

  const topPicks = candidates.slice(0, 3);

  if (topPicks.length === 0) {
    return {
      reply:
        lang === "mr"
          ? "या फिल्टरनुसार पदार्थ सापडला नाही. कृपया फिल्टर बदला किंवा 'झटपट', 'बटाटा', 'हलकं' असं शोधा."
          : "No exact match for those filters! Try clearing a filter or searching 'quick dinner', 'batata', or 'light'.",
      picks: []
    };
  }

  const best = topPicks[0].dish;
  let reply;
  if (lang === "mr") {
    reply = `आज रात्रीसाठी **${best.marathi}** (${best.name}) छान पर्याय आहे! वेळ: **${best.prepTime} मिनिटे**. सोबत **${best.pairWith.join(", ")}** वाढू शकता.`;
  } else {
    const reasonText =
      topPicks[0].reasons.length > 0
        ? `because it ${topPicks[0].reasons.slice(0, 2).join(" & ")}`
        : "as a delicious Maharashtrian dinner";
    reply = `For tonight's dinner, **${best.name}** (${best.marathi}) is a great pick ${reasonText}. It takes about **${best.prepTime} mins** — serve with **${best.pairWith.join(", ")}**.`;
  }

  return {
    reply,
    picks: topPicks.map((c) => c.dish)
  };
}

function getTodaysSpecialThali(pool = MAHARASHTRIAN_DISHES, lang = "mr") {
  const source = pool.length > 0 ? pool : MAHARASHTRIAN_DISHES;
  const main = source[Math.floor(Math.random() * source.length)];
  return {
    main,
    sides: main.pairWith,
    greeting: lang === "mr" ? "आजचा खास डिनर बेत ✨" : "Tonight's Special Dinner Thali ✨"
  };
}

// Client-side Daily Cache + Non-blocking Cloudflare Worker AI Caller (8s max)
const AI_DAILY_CACHE_KEY = "aai_ai_daily_cache";
const DEFAULT_WORKER_URL = "https://aai-dinner-ai-worker.priteshrajubiradar.workers.dev";

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function readDailyAiCache(cacheKey) {
  try {
    const store = JSON.parse(localStorage.getItem(AI_DAILY_CACHE_KEY) || "{}");
    const today = getTodayDateKey();
    if (store.date !== today) return null;
    return store.items && store.items[cacheKey] ? store.items[cacheKey] : null;
  } catch (_) {
    return null;
  }
}

function writeDailyAiCache(cacheKey, value) {
  try {
    const today = getTodayDateKey();
    const existing = JSON.parse(localStorage.getItem(AI_DAILY_CACHE_KEY) || "{}");
    const items = existing.date === today && existing.items ? existing.items : {};
    items[cacheKey] = value;
    localStorage.setItem(AI_DAILY_CACHE_KEY, JSON.stringify({ date: today, items }));
  } catch (_) {}
}

async function askCloudAIWithFallback(userQuery, options = {}) {
  const workerUrl = (options.workerUrl || localStorage.getItem("aai_worker_url") || DEFAULT_WORKER_URL).trim();
  const lang = options.lang === "en" ? "en" : "mr";
  const pool = Array.isArray(options.pool) && options.pool.length > 0 ? options.pool : MAHARASHTRIAN_DISHES;

  if (!workerUrl || !navigator.onLine || !userQuery) {
    return null;
  }

  const norm = normalizeQuery(userQuery);
  const cacheKey = `${lang}|${options.upvasMode ? 1 : 0}|${norm}|${pool.length}`;
  const cached = readDailyAiCache(cacheKey);
  if (cached) {
    return cached;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(workerUrl, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      // Privacy: never send personal names to the AI service
      body: JSON.stringify({
        query: userQuery,
        lang,
        dishes: pool.map((d) => ({
          id: d.id,
          name: d.name,
          marathi: d.marathi,
          prepTime: d.prepTime,
          tags: d.tags,
          ingredients: d.ingredients
        }))
      })
    });

    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.fallback || !Array.isArray(data.dishIds)) return null;

    const allowedIds = new Set(pool.map((d) => d.id));
    const validIds = data.dishIds.filter((id) => allowedIds.has(id)).slice(0, 3);
    if (validIds.length === 0) return null;

    const result = {
      dishIds: validIds,
      reason: data.reason || "",
      model: data.model || "gemini"
    };
    writeDailyAiCache(cacheKey, result);
    return result;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
