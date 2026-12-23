// 100% Free, Offline-Capable Maharashtrian Dinner AI Engine
// Understands English, Hinglish, and Marathi keywords with zero API cost.

const KEYWORD_SYNONYMS = {
  quick: ["quick", "fast", "jhatpat", "patkan", "15", "20", "easy", "tired", "lazy", "simple"],
  light: ["light", "halka", "soft", "digest", "sick", "stomach", "diet", "healthy"],
  spicy: ["spicy", "tikhat", "hot", "masaledar", "chatpata", "kolhapuri", "teekha"],
  mild: ["mild", "sweet", "kids", "children", "non-spicy", "less spicy", "goad"],
  upvas: ["upvas", "fast", "fasting", "ekadashi", "vrat", "sabudana"],
  festive: ["festive", "special", "guest", "guests", "party", "weekend", "sunday", "san"],
  healthy: ["healthy", "protein", "iron", "greens", "sprouts", "nutritious", "diet"],
  winter: ["winter", "cold", "thandi", "rain", "monsoon", "paus"],
  comfort: ["comfort", "homely", "gharghuti", "warm", "cozy", "dal", "varan"],
  "gluten-free": ["gluten", "no wheat", "bhakri", "jowar", "bajra"],
  // Ingredient synonyms
  bhendi: ["bhendi", "bhindi", "okra", "ladyfinger"],
  brinjal: ["brinjal", "vangi", "vangyache", "baingan", "eggplant"],
  potato: ["potato", "batata", "aloo"],
  besan: ["besan", "pithla", "zunka", "gram flour"],
  matki: ["matki", "sprouts", "usal", "misal"],
  methi: ["methi", "fenugreek", "greens", "palak"],
  rice: ["rice", "bhaat", "pulao", "khichdi"],
  dal: ["dal", "varan", "amti", "toor"]
};

function normalizeQuery(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").trim();
}

function extractMatchedConcepts(query) {
  const norm = normalizeQuery(query);
  const words = norm.split(/\s+/);
  const matched = new Set();

  for (const [concept, synonyms] of Object.entries(KEYWORD_SYNONYMS)) {
    for (const syn of synonyms) {
      if (norm.includes(syn)) {
        matched.add(concept);
      }
    }
  }
  return { norm, words, matched };
}

function scoreDish(dish, { norm, words, matched }) {
  let score = 0;
  const reasons = [];

  // Direct name or Marathi match
  if (norm && dish.name.toLowerCase().includes(norm)) {
    score += 10;
    reasons.push("matches your request");
  }

  // Tag matching
  for (const tag of dish.tags) {
    if (matched.has(tag) || words.includes(tag)) {
      score += 4;
      reasons.push(tag);
    }
  }

  // Ingredient matching
  for (const ing of dish.ingredients) {
    for (const w of words) {
      if (w.length > 2 && ing.toLowerCase().includes(w)) {
        score += 5;
        reasons.push(`uses ${ing}`);
      }
    }
    for (const concept of matched) {
      if (ing.toLowerCase().includes(concept)) {
        score += 4;
        reasons.push(`uses ${ing}`);
      }
    }
  }

  // Spice level matching
  if (matched.has("spicy") && dish.spice.toLowerCase().includes("spicy")) {
    score += 3;
    reasons.push("spicy & flavorful");
  }
  if (matched.has("mild") && dish.spice.toLowerCase().includes("mild")) {
    score += 3;
    reasons.push("mild & family-friendly");
  }

  // Quick time bonus
  if (matched.has("quick") && dish.prepTime <= 25) {
    score += 4;
    reasons.push(`ready in ${dish.prepTime} mins`);
  }

  return { dish, score, reasons: [...new Set(reasons)] };
}

function askAaiAI(userQuery, activeFilters = {}) {
  const queryInfo = extractMatchedConcepts(userQuery || "");

  let candidates = MAHARASHTRIAN_DISHES.map((d) => scoreDish(d, queryInfo));

  // Apply UI quick-filter boosts if any
  if (activeFilters.maxTime) {
    candidates = candidates.filter((c) => c.dish.prepTime <= activeFilters.maxTime);
  }
  if (activeFilters.tag) {
    candidates = candidates.filter((c) => c.dish.tags.includes(activeFilters.tag));
  }

  // Sort by score descending, with slight random tie-breaker for variety
  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Math.random() - 0.5;
  });

  const topPicks = candidates.slice(0, 3);

  if (topPicks.length === 0) {
    return {
      reply: "Aai, I couldn't find an exact match for those filters! Try clearing a filter or asking me something like 'quick dinner', 'something with batata', or 'light comfort food'.",
      picks: []
    };
  }

  const best = topPicks[0].dish;
  const reasonText =
    topPicks[0].reasons.length > 0
      ? `because it ${topPicks[0].reasons.slice(0, 2).join(" & ")}`
      : "as a delicious Maharashtrian dinner";

  const reply = `Namaskar Aai! 🙏 For tonight's dinner, I recommend **${best.name}** (${best.marathi}) ${reasonText}. It takes about **${best.prepTime} mins**. Pair it with **${best.pairWith.join(", ")}** for a complete meal!`;

  return {
    reply,
    picks: topPicks.map((c) => c.dish)
  };
}

function getTodaysSpecialThali() {
  const main = MAHARASHTRIAN_DISHES[Math.floor(Math.random() * MAHARASHTRIAN_DISHES.length)];
  return {
    main,
    sides: main.pairWith,
    greeting: "Aajcha Special Dinner Thali ✨"
  };
}
