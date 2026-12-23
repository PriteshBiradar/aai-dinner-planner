// UI Controller for Aai's Dinner Planner (Step 1: Home Screen, Greeting, Language Toggle, 3 Suggestions, Bottom Tabs)

const UI_STRINGS = {
  mr: {
    greeting: "नमस्कार, सोनूची मम्मी! 🙏",
    subGreeting: "आज रात्री जेवणात काय बनवायचं?",
    langBtn: "English",
    planLabel: "✅ सोनूची मम्मी, आजच्या जेवणाचा बेत ठरला!",
    changeBtn: "बदला",
    askHeading: "आज काय बनवायचं?",
    askSub: "साहित्य बोला किंवा टाइप करा — झटपट ३ पर्याय मिळतील.",
    queryPlaceholder: "उदा. झटपट, बटाटा, भेंडी, हलकं...",
    askBtn: "✨ आजचे ३ पर्याय सुचवा",
    voiceBtn: "🎤 बोला",
    voiceListening: "🎙️ ऐकत आहे... मराठीत बोला",
    voiceUnsupported: "या ब्राउझरमध्ये आवाज ओळख उपलब्ध नाही — कृपया खाली टाइप करा.",
    voiceError: "आवाज ऐकू आला नाही — कृपया पुन्हा बोला किंवा टाइप करा.",
    surpriseBtn: "🎲 सरप्राइज द्या",
    filterDrawerTitle: "🎛️ वेळ आणि प्रकार फिल्टर",
    timeLabel: "⏱️ वेळ:",
    tagLabel: "🍽️ प्रकार:",
    resetBtn: "रीसेट",
    resultsToday: "आजचे ३ पर्याय",
    resultsSurprise: "आजचा खास सरप्राइज बेत",
    resultsAiPrefix: "तुमच्यासाठी ३ उत्तम पर्याय",
    showMore: "पुढचे ३ पहा",
    weekHeading: "आठवड्याचा बेत",
    weekPlaceholder: "लवकरच पूर्ण ७ दिवसांचा डिनर प्लॅनर आणि किराणा यादी येथे दिसेल!",
    favHeading: "आवडते पदार्थ ❤️",
    emptyFav: "सोनूची मम्मी, अजून कोणताही आवडता पदार्थ निवडला नाही. पदार्थावरील ❤️ दाबून जतन करा!",
    emptyFilter: "सोनूची मम्मी, या फिल्टरनुसार पदार्थ सापडले नाहीत. कृपया रीसेट करा.",
    ingredientsLabel: "साहित्य:",
    pairLabel: "सोबत काय वाढायचं:",
    tipLabel: "💡 खास टीप:",
    minsUnit: "मिनिटे",
    makeTonight: "✅ आज हे बनवायचं",
    viewStepsBtn: "📖 पायऱ्या पहा",
    serveWithPrefix: "सोबत:",
    readAloud: "🔊 वाचून दाखवा",
    stopReading: "⏹️ थांबवा",
    speechUnsupported: "या फोनवर वाचून दाखवण्याची सुविधा उपलब्ध नाही.",
    wakeLockOn: "🔆 स्क्रीन चालू राहील",
    wakeLockBtnOn: "🔆 स्क्रीन चालू आहे",
    wakeLockBtnOff: "🔆 स्क्रीन चालू ठेवा",
    wakeLockUnsupported: "स्क्रीन वेक लॉक उपलब्ध नाही — फोनची स्क्रीन सेटिंग तपासा.",
    stepLabel: "पायरी",
    prevStep: "⬅️ मागील",
    nextStep: "पुढील ➡️",
    doneStep: "✅ पूर्ण झाले",
    step1Title: "१. साहित्य तयार ठेवा",
    step2Title: "२. खास कृती / टीप",
    step3Title: "३. गरमागरम वाढा",
    recipeDataNote: "टीप: ही माहिती मूळ यादीतील साहित्य, खास टीप आणि जोडपदार्थांवर आधारित आहे.",
    whatsappBtn: "💬 WhatsApp वर कळवा",
    whatsappMsg: "आज रात्रीच्या जेवणात:",
    hiddenRecent: "मागील ५ दिवसांत बनवलेले लपवले आहेत • पहा",
    showingRecent: "सर्व पदार्थ दिसत आहेत • ५ दिवसांतले लपवा",
    cookedRecentlyTag: "५ दिवसांत बनवला",
    fridgeToggleBtn: "🥬 फ्रिज तपासा",
    fridgeHeading: "घरी असलेलं साहित्य निवडा:",
    fridgeClearBtn: "साफ",
    fridgeSearchBtn: "🍳 ३ पदार्थ शोधा",
    fridgePickFirst: "कृपया आधी फ्रिजमधील किमान १ साहित्य निवडा.",
    fridgeResults: "तुमच्या साहित्यानुसार ३ पर्याय",
    fridgeAllReady: "✅ सर्व मुख्य साहित्य घरी आहे!",
    fridgeMissingPrefix: "🛒 कमी साहित्य:",
    upvasOff: "🙏 उपवास: बंद",
    upvasOn: "🙏 उपवास: चालू",
    regenWeekBtn: "🔄 नवीन आठवडा बेत बनवा",
    swapBtn: "🔄 बदला",
    groceryHeading: "🛒 आठवड्याची किराणा यादी",
    clearGroceryBtn: "खूणा साफ करा",
    shareGroceryBtn: "💬 किराणा यादी WhatsApp करा",
    grocerySharePrefix: "या आठवड्याची किराणा यादी:",
    workerSummary: "⚙️ मोफत AI सेटिंग (ऐच्छिक)",
    workerSaveBtn: "जतन करा",
    workerSavedMsg: "✅ AI सेटिंग जतन झाली!"
  },
  en: {
    greeting: "Hello, Sonu chi Mummy! 🙏",
    subGreeting: "What should we make for dinner tonight?",
    langBtn: "मराठी",
    planLabel: "✅ Sonu chi Mummy, tonight's dinner is set!",
    changeBtn: "Change",
    askHeading: "What's for dinner tonight?",
    askSub: "Speak or type an ingredient — get 3 quick ideas.",
    queryPlaceholder: "e.g. quick, batata, bhendi, light...",
    askBtn: "✨ Suggest Top 3",
    voiceBtn: "🎤 Speak",
    voiceListening: "🎙️ Listening... please speak now",
    voiceUnsupported: "Voice input isn't supported here — please type below.",
    voiceError: "Could not hear clearly — try again or type below.",
    surpriseBtn: "🎲 Surprise Me",
    filterDrawerTitle: "🎛️ Time & Style Filters",
    timeLabel: "⏱️ Time:",
    tagLabel: "🍽️ Style:",
    resetBtn: "Reset",
    resultsToday: "Top 3 Suggestions",
    resultsSurprise: "Tonight's Surprise Pick",
    resultsAiPrefix: "Top 3 picks for you",
    showMore: "Show Next 3",
    weekHeading: "Weekly Dinner Plan",
    weekPlaceholder: "The full 7-day dinner planner and grocery list will appear here soon!",
    favHeading: "Favorite Dishes ❤️",
    emptyFav: "Sonu chi Mummy, you haven't saved any favorites yet. Tap ❤️ on any dish to save it!",
    emptyFilter: "Sonu chi Mummy, no dishes match these filters. Please tap Reset.",
    ingredientsLabel: "Ingredients:",
    pairLabel: "Serve with:",
    tipLabel: "💡 Tip:",
    minsUnit: "mins",
    makeTonight: "✅ Make This Tonight",
    viewStepsBtn: "📖 Step-by-Step",
    serveWithPrefix: "Serve with:",
    readAloud: "🔊 Read Aloud",
    stopReading: "⏹️ Stop",
    speechUnsupported: "Read-aloud is not supported on this browser.",
    wakeLockOn: "🔆 Screen will stay awake while cooking",
    wakeLockBtnOn: "🔆 Screen Awake",
    wakeLockBtnOff: "🔆 Keep Screen On",
    wakeLockUnsupported: "Wake Lock not supported on this browser.",
    stepLabel: "Step",
    prevStep: "⬅️ Prev",
    nextStep: "Next ➡️",
    doneStep: "✅ Done",
    step1Title: "1. Prep Ingredients",
    step2Title: "2. Cooking Tip & Prep",
    step3Title: "3. Serve With",
    recipeDataNote: "Note: Steps are structured directly from verified ingredients, tips, and pairings in dishes.js.",
    whatsappBtn: "💬 Share on WhatsApp",
    whatsappMsg: "Tonight's dinner plan:",
    hiddenRecent: "Hiding dishes cooked in last 5 days • Show all",
    showingRecent: "Showing all dishes • Hide last 5 days",
    cookedRecentlyTag: "Cooked recently",
    fridgeToggleBtn: "🥬 Check Fridge",
    fridgeHeading: "Tap ingredients you have:",
    fridgeClearBtn: "Clear",
    fridgeSearchBtn: "🍳 Find Top 3",
    fridgePickFirst: "Please tap at least 1 ingredient first.",
    fridgeResults: "Top 3 Matches for Your Fridge",
    fridgeAllReady: "✅ You have all ingredients!",
    fridgeMissingPrefix: "🛒 Missing:",
    upvasOff: "🙏 Upvas: OFF",
    upvasOn: "🙏 Upvas: ON",
    regenWeekBtn: "🔄 New Week Plan",
    swapBtn: "🔄 Swap",
    groceryHeading: "🛒 Weekly Grocery List",
    clearGroceryBtn: "Clear Checks",
    shareGroceryBtn: "💬 Share Grocery List",
    grocerySharePrefix: "This week's grocery list:",
    workerSummary: "⚙️ Free Cloud AI Settings (Optional)",
    workerSaveBtn: "Save",
    workerSavedMsg: "✅ AI Worker URL saved!"
  }
};

const FRIDGE_ITEMS = [
  { key: "potato", emoji: "🥔", mr: "बटाटा", en: "Potato", aliases: ["potato"] },
  { key: "onion", emoji: "🧅", mr: "कांदा", en: "Onion", aliases: ["onion", "spring onion"] },
  { key: "tomato", emoji: "🍅", mr: "टोमॅटो", en: "Tomato", aliases: ["tomato"] },
  { key: "bhendi", emoji: "🫛", mr: "भेंडी", en: "Bhendi", aliases: ["bhendi"] },
  { key: "brinjal", emoji: "🍆", mr: "वांगी", en: "Brinjal", aliases: ["brinjal", "baby brinjal", "large brinjal"] },
  { key: "methi", emoji: "🌿", mr: "मेथी", en: "Methi", aliases: ["fenugreek leaves"] },
  { key: "matki", emoji: "🌱", mr: "मटकी", en: "Matki", aliases: ["matki", "sprouted matki"] },
  { key: "dal", emoji: "🫘", mr: "तूर/चणा डाळ", en: "Dal", aliases: ["toor dal", "chana dal", "moong dal"] },
  { key: "besan", emoji: "🟡", mr: "बेसन", en: "Besan", aliases: ["besan"] },
  { key: "rice", emoji: "🍚", mr: "तांदूळ/भात", en: "Rice", aliases: ["rice"] },
  { key: "poha", emoji: "🥣", mr: "पोहे", en: "Poha", aliases: ["poha"] },
  { key: "sabudana", emoji: "⚪", mr: "साबुदाणा", en: "Sabudana", aliases: ["sabudana"] },
  { key: "peanuts", emoji: "🥜", mr: "शेंगदाणे", en: "Peanuts", aliases: ["peanuts", "peanut powder"] },
  { key: "coconut", emoji: "🥥", mr: "खोबरं", en: "Coconut", aliases: ["coconut"] },
  { key: "curd", emoji: "🥛", mr: "दही", en: "Curd", aliases: ["curd"] },
  { key: "jowar", emoji: "🫓", mr: "ज्वारी पीठ", en: "Jowar Flour", aliases: ["jowar flour", "thalipeeth bhajani", "wheat flour"] }
];

const fridgeToggleBtn = document.getElementById("fridge-toggle-btn");
const fridgePanel = document.getElementById("fridge-panel");
const fridgeGrid = document.getElementById("fridge-grid");
const fridgeClearBtn = document.getElementById("fridge-clear-btn");
const fridgeSearchBtn = document.getElementById("fridge-search-btn");
const fridgeHeading = document.getElementById("fridge-heading");

let selectedFridgeKeys = [];
let activeMissingMap = null;

const upvasToggleBtn = document.getElementById("upvas-toggle-btn");
const regenWeekBtn = document.getElementById("regen-week-btn");
const weekListEl = document.getElementById("week-list");
const groceryHeadingEl = document.getElementById("grocery-heading");
const groceryListEl = document.getElementById("grocery-list");
const clearGroceryBtn = document.getElementById("clear-grocery-btn");
const shareGroceryBtn = document.getElementById("share-grocery-btn");
const workerSummaryEl = document.getElementById("worker-summary");
const workerUrlInput = document.getElementById("worker-url-input");
const saveWorkerBtn = document.getElementById("save-worker-btn");

const WEEK_DAYS = [
  { key: "mon", mr: "सोमवार", en: "Monday" },
  { key: "tue", mr: "मंगळवार", en: "Tuesday" },
  { key: "wed", mr: "बुधवार", en: "Wednesday" },
  { key: "thu", mr: "गुरुवार", en: "Thursday" },
  { key: "fri", mr: "शुक्रवार", en: "Friday" },
  { key: "sat", mr: "शनिवार", en: "Saturday" },
  { key: "sun", mr: "रविवार", en: "Sunday" }
];

let upvasMode = localStorage.getItem("aai_upvas_mode") === "true";
let weekPlan = JSON.parse(localStorage.getItem("aai_week_plan") || "null");
let groceryChecked = JSON.parse(localStorage.getItem("aai_grocery_checked") || "{}");

const aiQueryInput = document.getElementById("ai-query");
const voiceBtn = document.getElementById("voice-btn");
const voiceStatus = document.getElementById("voice-status");
const askAiBtn = document.getElementById("ask-ai-btn");
const surpriseBtn = document.getElementById("surprise-btn");
const aiResponseBox = document.getElementById("ai-response-box");
const aiResponseText = document.getElementById("ai-response-text");
const dishesGrid = document.getElementById("dishes-grid");
const favoritesGrid = document.getElementById("favorites-grid");
const resultsHeading = document.getElementById("results-heading");
const timeFilter = document.getElementById("time-filter");
const tagFilter = document.getElementById("tag-filter");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const langToggleBtn = document.getElementById("lang-toggle-btn");
const showMoreBtn = document.getElementById("show-more-btn");
const moreWrap = document.getElementById("more-wrap");

const tonightPlanBanner = document.getElementById("tonight-plan");
const planDishName = document.getElementById("plan-dish-name");
const planDishPair = document.getElementById("plan-dish-pair");
const whatsappShareBtn = document.getElementById("whatsapp-share-btn");
const clearPlanBtn = document.getElementById("clear-plan-btn");
const toggleRecentBtn = document.getElementById("toggle-recent-btn");

const recipeModal = document.getElementById("recipe-modal");
const recipeModalTitle = document.getElementById("recipe-modal-title");
const recipeModalSub = document.getElementById("recipe-modal-sub");
const closeRecipeBtn = document.getElementById("close-recipe-btn");
const readAloudBtn = document.getElementById("read-aloud-btn");
const wakelockBtn = document.getElementById("wakelock-btn");
const wakelockStatus = document.getElementById("wakelock-status");
const stepProgress = document.getElementById("step-progress");
const stepCard = document.getElementById("step-card");
const prevStepBtn = document.getElementById("prev-step-btn");
const nextStepBtn = document.getElementById("next-step-btn");
const recipeDataNote = document.getElementById("recipe-data-note");

const FIVE_DAYS_MS = 5 * 24 * 60 * 60 * 1000;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const ONLINE_IMG_CACHE_KEY = "aai_online_images_v1";
let currentLang = localStorage.getItem("aai_lang") || "mr";
let currentTab = "today";
let favorites = JSON.parse(localStorage.getItem("aai_favorites") || "[]");
let tonightPlan = JSON.parse(localStorage.getItem("aai_tonight_plan") || "null");
let cookHistory = JSON.parse(localStorage.getItem("aai_cook_history") || "{}");
let onlineImageCache = JSON.parse(localStorage.getItem(ONLINE_IMG_CACHE_KEY) || "null");
let onlineImageMap = (onlineImageCache && onlineImageCache.map) ? onlineImageCache.map : {};
let includeRecentDishes = false;
let currentList = [];
let pageOffset = 0;
let currentHeadingState = { type: "today", query: "" };

function isCookedRecently(dishId) {
  const ts = cookHistory[dishId];
  return Boolean(ts && Date.now() - ts < FIVE_DAYS_MS);
}

function getEligiblePool() {
  let base = [...MAHARASHTRIAN_DISHES];
  if (upvasMode) {
    const upvasOnly = base.filter((d) => d.tags.includes("upvas"));
    return upvasOnly.length > 0 ? upvasOnly : base;
  }
  if (includeRecentDishes) return base;
  const fresh = base.filter((d) => !isCookedRecently(d.id));
  return fresh.length > 0 ? fresh : base;
}

function updateUpvasUI() {
  upvasToggleBtn.textContent = upvasMode ? t("upvasOn") : t("upvasOff");
  upvasToggleBtn.classList.toggle("active", upvasMode);
  upvasToggleBtn.setAttribute("aria-pressed", String(upvasMode));
}

function updateRecentToggleUI() {
  const recentCount = MAHARASHTRIAN_DISHES.filter((d) => isCookedRecently(d.id)).length;
  if (recentCount === 0) {
    toggleRecentBtn.classList.add("hidden");
    return;
  }
  toggleRecentBtn.classList.remove("hidden");
  toggleRecentBtn.textContent = includeRecentDishes
    ? t("showingRecent")
    : `${t("hiddenRecent")} (${recentCount})`;
}

function t(key) {
  return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.en[key];
}

function formatMarkdownBold(text) {
  return text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
}

function getDishTitle(dish) {
  return currentLang === "mr" ? dish.marathi : dish.name;
}

function getDishSubtitle(dish) {
  return currentLang === "mr" ? dish.name : dish.marathi;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.getElementById("greeting-text").textContent = t("greeting");
  document.getElementById("sub-greeting").textContent = t("subGreeting");
  langToggleBtn.textContent = t("langBtn");

  document.getElementById("plan-label").textContent = t("planLabel");
  clearPlanBtn.textContent = t("changeBtn");

  document.getElementById("ask-heading").textContent = t("askHeading");
  document.getElementById("ask-sub").textContent = t("askSub");
  aiQueryInput.placeholder = t("queryPlaceholder");
  voiceBtn.textContent = t("voiceBtn");
  askAiBtn.textContent = t("askBtn");
  surpriseBtn.textContent = t("surpriseBtn");

  document.getElementById("time-filter-label").textContent = t("timeLabel");
  document.getElementById("tag-filter-label").textContent = t("tagLabel");
  document.getElementById("filter-drawer-title").textContent = t("filterDrawerTitle");
  resetFiltersBtn.textContent = t("resetBtn");
  showMoreBtn.textContent = t("showMore");

  document.getElementById("week-heading").textContent = t("weekHeading");
  regenWeekBtn.textContent = t("regenWeekBtn");
  groceryHeadingEl.textContent = t("groceryHeading");
  clearGroceryBtn.textContent = t("clearGroceryBtn");
  shareGroceryBtn.textContent = t("shareGroceryBtn");
  workerSummaryEl.textContent = t("workerSummary");
  saveWorkerBtn.textContent = t("workerSaveBtn");
  workerUrlInput.value = localStorage.getItem("aai_worker_url") || DEFAULT_WORKER_URL;
  document.getElementById("fav-heading").textContent = t("favHeading");
  fridgeToggleBtn.textContent = t("fridgeToggleBtn");
  fridgeHeading.textContent = t("fridgeHeading");
  fridgeClearBtn.textContent = t("fridgeClearBtn");
  fridgeSearchBtn.textContent = t("fridgeSearchBtn");
  updateUpvasUI();
  if (!fridgePanel.classList.contains("hidden")) renderFridgeGrid();
  if (currentTab === "week") renderWeekTab();
  updateResultsHeading();

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.textContent = chip.getAttribute(`data-label-${currentLang}`);
  });

  document.querySelectorAll("select option[data-mr]").forEach((opt) => {
    opt.textContent = opt.getAttribute(`data-${currentLang}`);
  });

  document.querySelectorAll(".nav-label[data-mr]").forEach((lbl) => {
    lbl.textContent = lbl.getAttribute(`data-${currentLang}`);
  });

  renderTonightPlan();
  updateRecentToggleUI();
  renderCurrentList();
  if (currentTab === "favorites") renderFavoritesTab();
}

function buildWhatsAppUrl(dish) {
  const text = `${t("whatsappMsg")} ${dish.marathi} (${dish.name}) 🍛\n${t("serveWithPrefix")} ${dish.pairWith.join(", ")}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

function renderTonightPlan() {
  if (!tonightPlan) {
    tonightPlanBanner.classList.add("hidden");
    return;
  }
  planDishName.textContent = `${getDishTitle(tonightPlan)} (${getDishSubtitle(tonightPlan)})`;
  planDishPair.textContent = `${t("serveWithPrefix")} ${tonightPlan.pairWith.join(", ")} • ⏱️ ${tonightPlan.prepTime} ${t("minsUnit")}`;
  whatsappShareBtn.textContent = t("whatsappBtn");
  whatsappShareBtn.href = buildWhatsAppUrl(tonightPlan);
  tonightPlanBanner.classList.remove("hidden");
}

function setTonightPlan(dish) {
  tonightPlan = dish;
  cookHistory[dish.id] = Date.now();
  localStorage.setItem("aai_tonight_plan", JSON.stringify(dish));
  localStorage.setItem("aai_cook_history", JSON.stringify(cookHistory));
  renderTonightPlan();
  updateRecentToggleUI();
  applyFilters();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleFavorite(dishId) {
  if (favorites.includes(dishId)) {
    favorites = favorites.filter((id) => id !== dishId);
  } else {
    favorites.push(dishId);
  }
  localStorage.setItem("aai_favorites", JSON.stringify(favorites));
  renderCurrentList();
  renderFavoritesTab();
}

function getDishImageSrc(dish) {
  return onlineImageMap[dish.id] || `images/${dish.id}.webp`;
}

function createDishCard(dish) {
  const isFav = favorites.includes(dish.id);
  const missingList = activeMissingMap ? activeMissingMap[dish.id] : null;
  let missingBadgeHtml = "";
  if (Array.isArray(missingList)) {
    missingBadgeHtml =
      missingList.length === 0
        ? `<div class="missing-badge ready">${t("fridgeAllReady")}</div>`
        : `<div class="missing-badge">${t("fridgeMissingPrefix")} ${missingList.join(", ")} (${missingList.length})</div>`;
  }
  const card = document.createElement("article");
  card.className = "dish-card";
  const localFallback = `images/${dish.id}.webp`;
  card.innerHTML = `
    <div class="dish-photo-wrap">
      <img
        class="dish-photo"
        data-dish-id="${dish.id}"
        src="${getDishImageSrc(dish)}"
        width="320"
        height="180"
        loading="lazy"
        decoding="async"
        referrerpolicy="no-referrer"
        alt="${getDishTitle(dish)}"
      />
    </div>
    <div class="dish-top">
      <div>
        <h3 class="dish-title">${getDishTitle(dish)}</h3>
        <div class="dish-subtitle">${getDishSubtitle(dish)}</div>
      </div>
      <button class="fav-btn" type="button" aria-label="Favorite" data-id="${dish.id}">
        ${isFav ? "❤️" : "🤍"}
      </button>
    </div>
    ${missingBadgeHtml}
    <div class="dish-meta">
      <span class="meta-pill">⏱️ ${dish.prepTime} ${t("minsUnit")}</span>
      <span class="meta-pill">🌶️ ${dish.spice}</span>
    </div>
    <p class="dish-pair-line"><strong>${t("pairLabel")}</strong> ${dish.pairWith.join(", ")}</p>
    <div class="dish-tip">${t("tipLabel")} ${dish.tip}</div>
    <div class="card-actions">
      <button class="btn-outline view-steps-btn" type="button" data-id="${dish.id}">${t("viewStepsBtn")}</button>
      <button class="btn-primary select-dinner-btn" type="button" data-id="${dish.id}">${t("makeTonight")}</button>
    </div>
  `;

  const imgEl = card.querySelector(".dish-photo");
  imgEl.addEventListener("error", () => {
    if (!imgEl.src.endsWith(localFallback)) {
      imgEl.src = localFallback;
    }
  });
  card.querySelector(".fav-btn").addEventListener("click", () => toggleFavorite(dish.id));
  card.querySelector(".view-steps-btn").addEventListener("click", () => openRecipeModal(dish));
  card.querySelector(".select-dinner-btn").addEventListener("click", () => setTonightPlan(dish));
  return card;
}

function renderCurrentList() {
  dishesGrid.innerHTML = "";
  if (currentList.length === 0) {
    moreWrap.classList.add("hidden");
    dishesGrid.innerHTML = `<div class="empty-state"><p>${t("emptyFilter")}</p></div>`;
    return;
  }

  const slice = currentList.slice(pageOffset, pageOffset + 3);
  slice.forEach((dish) => dishesGrid.appendChild(createDishCard(dish)));

  if (currentList.length > 3) {
    moreWrap.classList.remove("hidden");
  } else {
    moreWrap.classList.add("hidden");
  }
}

function renderFavoritesTab() {
  favoritesGrid.innerHTML = "";
  const favDishes = MAHARASHTRIAN_DISHES.filter((d) => favorites.includes(d.id));
  if (favDishes.length === 0) {
    favoritesGrid.innerHTML = `<div class="empty-state"><p>${t("emptyFav")}</p></div>`;
    return;
  }
  favDishes.forEach((dish) => favoritesGrid.appendChild(createDishCard(dish)));
}

let latestQueryToken = 0;

function updateResultsHeading() {
  if (currentHeadingState.type === "ai") {
    resultsHeading.textContent = `${t("resultsAiPrefix")}: "${currentHeadingState.query}"`;
  } else if (currentHeadingState.type === "surprise") {
    resultsHeading.textContent = t("resultsSurprise");
  } else if (currentHeadingState.type === "fridge") {
    resultsHeading.textContent = t("fridgeResults");
  } else {
    resultsHeading.textContent = t("resultsToday");
  }
}

function handleAskAI(customQuery) {
  activeMissingMap = null;
  const query = typeof customQuery === "string" ? customQuery : aiQueryInput.value.trim();
  if (!query) {
    handleSurpriseMe();
    return;
  }

  const maxTime = timeFilter.value ? Number(timeFilter.value) : null;
  const tag = tagFilter.value || null;
  const pool = getEligiblePool();

  // 1. Show offline results immediately — never block the screen waiting for AI
  const { reply, picks } = askAaiAI(query, { maxTime, tag, lang: currentLang, pool });
  aiResponseText.innerHTML = formatMarkdownBold(reply);
  aiResponseBox.classList.remove("hidden");

  if (picks.length > 0) {
    currentHeadingState = { type: "ai", query };
    updateResultsHeading();
    currentList = picks;
    pageOffset = 0;
    renderCurrentList();
  }

  // 2. Non-blocking upgrade via Cloudflare Worker (8s max, free models only, daily cache)
  const token = ++latestQueryToken;
  const filteredPool = pool.filter((d) => (!maxTime || d.prepTime <= maxTime) && (!tag || d.tags.includes(tag)));
  askCloudAIWithFallback(query, { lang: currentLang, upvasMode, pool: filteredPool }).then((cloudRes) => {
    if (token !== latestQueryToken || !cloudRes) return;
    const cloudDishes = cloudRes.dishIds
      .map((id) => filteredPool.find((d) => d.id === id))
      .filter(Boolean);
    if (cloudDishes.length > 0) {
      const prefix = cloudRes.reason ? `${cloudRes.reason} ` : "";
      aiResponseText.innerHTML = `${prefix}<span class="meta-pill">✨ ${cloudRes.model}</span>`;
      aiResponseBox.classList.remove("hidden");
      currentList = cloudDishes;
      pageOffset = 0;
      renderCurrentList();
    }
  });
}

function handleSurpriseMe() {
  activeMissingMap = null;
  const { main, sides, greeting } = getTodaysSpecialThali(getEligiblePool(), currentLang);
  const displayTitle = getDishTitle(main);
  aiResponseText.innerHTML = formatMarkdownBold(
    `${greeting} **${displayTitle}** (${main.prepTime} ${t("minsUnit")}) — ${t("serveWithPrefix")} **${sides.join(", ")}**`
  );
  aiResponseBox.classList.remove("hidden");
  currentHeadingState = { type: "surprise", query: "" };
  updateResultsHeading();
  currentList = [main];
  pageOffset = 0;
  renderCurrentList();
}

function applyFilters() {
  activeMissingMap = null;
  let filtered = getEligiblePool();
  const maxTime = timeFilter.value ? Number(timeFilter.value) : null;
  const tag = tagFilter.value;

  if (maxTime) {
    filtered = filtered.filter((d) => d.prepTime <= maxTime);
  }
  if (tag) {
    filtered = filtered.filter((d) => d.tags.includes(tag));
  }

  currentHeadingState = { type: "today", query: "" };
  updateResultsHeading();
  currentList = filtered;
  pageOffset = 0;
  renderCurrentList();
}

function switchTab(tabName) {
  currentTab = tabName;
  document.querySelectorAll(".tab-view").forEach((el) => el.classList.add("hidden"));
  document.getElementById(`tab-${tabName}`).classList.remove("hidden");
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
  if (tabName === "week") renderWeekTab();
  if (tabName === "favorites") renderFavoritesTab();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Weekly Planner + Swap + Grocery List + Upvas Mode
function generateWeekPlan() {
  const pool = [...MAHARASHTRIAN_DISHES].sort(() => Math.random() - 0.5);
  const plan = {};
  WEEK_DAYS.forEach((day, idx) => {
    plan[day.key] = pool[idx % pool.length].id;
  });
  weekPlan = plan;
  localStorage.setItem("aai_week_plan", JSON.stringify(weekPlan));
}

function swapDayDish(dayKey) {
  if (!weekPlan) generateWeekPlan();
  const currentId = weekPlan[dayKey];
  const pool = getEligiblePool();
  const usedIds = new Set(Object.values(weekPlan));
  const candidates = pool.filter((d) => d.id !== currentId && !usedIds.has(d.id));
  const fallback = pool.filter((d) => d.id !== currentId);
  const nonCurrentAll = MAHARASHTRIAN_DISHES.filter((d) => d.id !== currentId);
  const choices = candidates.length > 0 ? candidates : (fallback.length > 0 ? fallback : nonCurrentAll);
  const next = choices[Math.floor(Math.random() * choices.length)];
  weekPlan[dayKey] = next.id;
  localStorage.setItem("aai_week_plan", JSON.stringify(weekPlan));
  renderWeekTab();
}

function renderWeekTab() {
  if (!weekPlan) generateWeekPlan();
  weekListEl.innerHTML = "";

  const ingredientCounts = {};

  WEEK_DAYS.forEach((day) => {
    const dish = MAHARASHTRIAN_DISHES.find((d) => d.id === weekPlan[day.key]) || MAHARASHTRIAN_DISHES[0];
    dish.ingredients.forEach((ing) => {
      const key = ing.toLowerCase();
      ingredientCounts[key] = (ingredientCounts[key] || 0) + 1;
    });

    const row = document.createElement("article");
    row.className = "week-day-card";
    row.innerHTML = `
      <div class="week-day-name">${currentLang === "mr" ? day.mr : day.en}</div>
      <div class="week-dish-title">${getDishTitle(dish)}</div>
      <div class="dish-subtitle">${getDishSubtitle(dish)} • ⏱️ ${dish.prepTime} ${t("minsUnit")}</div>
      <button class="btn-outline swap-day-btn" type="button">${t("swapBtn")}</button>
    `;
    row.querySelector(".swap-day-btn").addEventListener("click", () => swapDayDish(day.key));
    weekListEl.appendChild(row);
  });

  // Render Grocery List
  groceryListEl.innerHTML = "";
  const sortedItems = Object.entries(ingredientCounts).sort((a, b) => b[1] - a[1]);
  const shareLines = [];

  sortedItems.forEach(([item, count]) => {
    const labelText = count > 1 ? `${item} (×${count})` : item;
    if (!groceryChecked[item]) {
      shareLines.push(`• ${labelText}`);
    }
    const li = document.createElement("li");
    const isChecked = Boolean(groceryChecked[item]);
    li.innerHTML = `<label><input type="checkbox" ${isChecked ? "checked" : ""} /> <span>${labelText}</span></label>`;
    li.querySelector("input").addEventListener("change", (e) => {
      groceryChecked[item] = e.target.checked;
      localStorage.setItem("aai_grocery_checked", JSON.stringify(groceryChecked));
      updateGroceryShareLink(sortedItems);
    });
    groceryListEl.appendChild(li);
  });

  updateGroceryShareLink(sortedItems);
}

function updateGroceryShareLink(sortedItems) {
  const remaining = sortedItems
    .filter(([item]) => !groceryChecked[item])
    .map(([item, count]) => (count > 1 ? `• ${item} (×${count})` : `• ${item}`));
  const body = `${t("grocerySharePrefix")}\n${remaining.join("\n")}`;
  shareGroceryBtn.href = `https://wa.me/?text=${encodeURIComponent(body)}`;
}

upvasToggleBtn.addEventListener("click", () => {
  upvasMode = !upvasMode;
  localStorage.setItem("aai_upvas_mode", String(upvasMode));
  updateUpvasUI();
  applyFilters();
});

regenWeekBtn.addEventListener("click", () => {
  generateWeekPlan();
  renderWeekTab();
});

clearGroceryBtn.addEventListener("click", () => {
  groceryChecked = {};
  localStorage.setItem("aai_grocery_checked", JSON.stringify(groceryChecked));
  renderWeekTab();
});

saveWorkerBtn.addEventListener("click", () => {
  const url = workerUrlInput.value.trim();
  if (url) {
    localStorage.setItem("aai_worker_url", url);
  } else {
    localStorage.removeItem("aai_worker_url");
  }
  saveWorkerBtn.textContent = t("workerSavedMsg");
  setTimeout(() => {
    saveWorkerBtn.textContent = t("workerSaveBtn");
  }, 2000);
});

// Fridge Picture Picker ("What's in my fridge")
function renderFridgeGrid() {
  fridgeGrid.innerHTML = "";
  FRIDGE_ITEMS.forEach((item) => {
    const isSelected = selectedFridgeKeys.includes(item.key);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `fridge-item${isSelected ? " selected" : ""}`;
    btn.setAttribute("aria-pressed", String(isSelected));
    btn.innerHTML = `<span class="fridge-emoji" aria-hidden="true">${item.emoji}</span><span>${currentLang === "mr" ? item.mr : item.en}</span>`;
    btn.addEventListener("click", () => {
      if (selectedFridgeKeys.includes(item.key)) {
        selectedFridgeKeys = selectedFridgeKeys.filter((k) => k !== item.key);
      } else {
        selectedFridgeKeys.push(item.key);
      }
      renderFridgeGrid();
    });
    fridgeGrid.appendChild(btn);
  });
}

function findDishesByFridge() {
  if (selectedFridgeKeys.length === 0) {
    aiResponseText.textContent = t("fridgePickFirst");
    aiResponseBox.classList.remove("hidden");
    return;
  }

  const ownedAliases = new Set();
  selectedFridgeKeys.forEach((key) => {
    const item = FRIDGE_ITEMS.find((f) => f.key === key);
    if (item) item.aliases.forEach((a) => ownedAliases.add(a));
  });

  const pantryStaples = new Set(["salt", "oil", "ghee", "turmeric", "mustard seeds", "cumin", "hing", "curry leaves", "green chilli", "garlic", "coriander", "lemon"]);
  const scored = getEligiblePool().map((dish) => {
    const missing = [];
    let matchedCount = 0;
    dish.ingredients.forEach((ing) => {
      const low = ing.toLowerCase();
      if (ownedAliases.has(low)) {
        matchedCount++;
      } else if (!pantryStaples.has(low)) {
        missing.push(ing);
      }
    });
    return { dish, missing, matchedCount };
  });

  // Sort strictly by fewest missing ingredients, then most matched ingredients
  scored.sort((a, b) => {
    if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
    return b.matchedCount - a.matchedCount;
  });

  activeMissingMap = {};
  scored.forEach((entry) => {
    activeMissingMap[entry.dish.id] = entry.missing;
  });

  aiResponseBox.classList.add("hidden");
  currentHeadingState = { type: "fridge", query: "" };
  updateResultsHeading();
  currentList = scored.map((s) => s.dish);
  pageOffset = 0;
  renderCurrentList();
}

fridgeToggleBtn.addEventListener("click", () => {
  fridgePanel.classList.toggle("hidden");
  renderFridgeGrid();
});
fridgeClearBtn.addEventListener("click", () => {
  selectedFridgeKeys = [];
  activeMissingMap = null;
  renderFridgeGrid();
  applyFilters();
});
fridgeSearchBtn.addEventListener("click", findDishesByFridge);

// Step-by-Step Recipe Modal + Read Aloud + Screen Wake Lock
let activeRecipeDish = null;
let activeSteps = [];
let currentStepIdx = 0;
let wakeLockSentinel = null;
let isSpeaking = false;

function buildDishSteps(dish) {
  return [
    {
      title: t("step1Title"),
      type: "checklist",
      items: dish.ingredients,
      speechText: `${getDishTitle(dish)}. ${t("step1Title")}: ${dish.ingredients.join(", ")}.`
    },
    {
      title: t("step2Title"),
      type: "text",
      body: `${dish.tip} (⏱️ ${dish.prepTime} ${t("minsUnit")}, 🌶️ ${dish.spice})`,
      speechText: `${t("step2Title")}: ${dish.tip}`
    },
    {
      title: t("step3Title"),
      type: "text",
      body: `${t("serveWithPrefix")} ${dish.pairWith.join(", ")}`,
      speechText: `${t("step3Title")}: ${dish.pairWith.join(", ")}.`
    }
  ];
}

function stopReading() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  readAloudBtn.textContent = t("readAloud");
}

function toggleReadAloud() {
  if (!("speechSynthesis" in window)) {
    wakelockStatus.textContent = t("speechUnsupported");
    wakelockStatus.classList.remove("hidden");
    return;
  }
  if (isSpeaking) {
    stopReading();
    return;
  }
  const step = activeSteps[currentStepIdx];
  if (!step) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(step.speechText);
  utter.lang = currentLang === "mr" ? "mr-IN" : "en-IN";
  utter.rate = 0.95;
  utter.onend = () => {
    isSpeaking = false;
    readAloudBtn.textContent = t("readAloud");
  };
  utter.onerror = () => {
    isSpeaking = false;
    readAloudBtn.textContent = t("readAloud");
  };
  isSpeaking = true;
  readAloudBtn.textContent = t("stopReading");
  window.speechSynthesis.speak(utter);
}

async function requestWakeLock() {
  if (!("wakeLock" in navigator)) {
    wakelockBtn.textContent = t("wakeLockBtnOff");
    wakelockStatus.textContent = t("wakeLockUnsupported");
    wakelockStatus.classList.remove("hidden");
    return;
  }
  try {
    wakeLockSentinel = await navigator.wakeLock.request("screen");
    wakelockBtn.textContent = t("wakeLockBtnOn");
    wakelockStatus.textContent = t("wakeLockOn");
    wakelockStatus.classList.remove("hidden");
    wakeLockSentinel.addEventListener("release", () => {
      wakeLockSentinel = null;
      wakelockBtn.textContent = t("wakeLockBtnOff");
    });
  } catch (_) {
    wakelockBtn.textContent = t("wakeLockBtnOff");
  }
}

async function releaseWakeLock() {
  if (wakeLockSentinel) {
    try {
      await wakeLockSentinel.release();
    } catch (_) {}
    wakeLockSentinel = null;
  }
  wakelockBtn.textContent = t("wakeLockBtnOff");
  wakelockStatus.classList.add("hidden");
}

function renderRecipeStep() {
  if (!activeRecipeDish) return;
  const step = activeSteps[currentStepIdx];
  stepProgress.textContent = `${t("stepLabel")} ${currentStepIdx + 1} / ${activeSteps.length}`;
  prevStepBtn.textContent = t("prevStep");
  prevStepBtn.disabled = currentStepIdx === 0;
  nextStepBtn.textContent = currentStepIdx === activeSteps.length - 1 ? t("doneStep") : t("nextStep");

  if (step.type === "checklist") {
    const itemsHtml = step.items
      .map((item) => `<li><label><input type="checkbox" /> <span>${item}</span></label></li>`)
      .join("");
    stepCard.innerHTML = `<h3>${step.title}</h3><ul class="step-checklist">${itemsHtml}</ul>`;
  } else {
    stepCard.innerHTML = `<h3>${step.title}</h3><p>${step.body}</p>`;
  }
  recipeDataNote.textContent = t("recipeDataNote");
}

function openRecipeModal(dish) {
  activeRecipeDish = dish;
  activeSteps = buildDishSteps(dish);
  currentStepIdx = 0;
  recipeModalTitle.textContent = getDishTitle(dish);
  recipeModalSub.textContent = getDishSubtitle(dish);
  readAloudBtn.textContent = t("readAloud");
  recipeModal.classList.remove("hidden");
  renderRecipeStep();
  requestWakeLock();
}

function closeRecipeModal() {
  stopReading();
  releaseWakeLock();
  activeRecipeDish = null;
  recipeModal.classList.add("hidden");
}

closeRecipeBtn.addEventListener("click", closeRecipeModal);
readAloudBtn.addEventListener("click", toggleReadAloud);
wakelockBtn.addEventListener("click", () => {
  if (wakeLockSentinel) {
    releaseWakeLock();
  } else {
    requestWakeLock();
  }
});
prevStepBtn.addEventListener("click", () => {
  if (currentStepIdx > 0) {
    stopReading();
    currentStepIdx--;
    renderRecipeStep();
  }
});
nextStepBtn.addEventListener("click", () => {
  stopReading();
  if (currentStepIdx < activeSteps.length - 1) {
    currentStepIdx++;
    renderRecipeStep();
  } else {
    closeRecipeModal();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && activeRecipeDish && !wakeLockSentinel) {
    requestWakeLock();
  }
});

// Voice Input (Web Speech API, mr-IN / en-IN with typing fallback)
let activeRecognition = null;

function showVoiceStatus(message) {
  voiceStatus.textContent = message;
  voiceStatus.classList.remove("hidden");
}

function startVoiceInput() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showVoiceStatus(t("voiceUnsupported"));
    aiQueryInput.focus();
    return;
  }

  if (activeRecognition) {
    activeRecognition.stop();
    activeRecognition = null;
    voiceBtn.classList.remove("listening");
    return;
  }

  const recognition = new SpeechRec();
  activeRecognition = recognition;
  recognition.lang = currentLang === "mr" ? "mr-IN" : "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  voiceBtn.classList.add("listening");
  showVoiceStatus(t("voiceListening"));

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    aiQueryInput.value = transcript;
    voiceStatus.classList.add("hidden");
    handleAskAI(transcript);
  };

  recognition.onerror = () => {
    showVoiceStatus(t("voiceError"));
    aiQueryInput.focus();
  };

  recognition.onend = () => {
    activeRecognition = null;
    voiceBtn.classList.remove("listening");
  };

  try {
    recognition.start();
  } catch (_) {
    activeRecognition = null;
    voiceBtn.classList.remove("listening");
    showVoiceStatus(t("voiceError"));
    aiQueryInput.focus();
  }
}

// Event Listeners
voiceBtn.addEventListener("click", startVoiceInput);
langToggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "mr" ? "en" : "mr";
  localStorage.setItem("aai_lang", currentLang);
  applyLanguage();
});

askAiBtn.addEventListener("click", () => handleAskAI());
aiQueryInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAskAI();
});
surpriseBtn.addEventListener("click", handleSurpriseMe);

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.getAttribute("data-query");
    aiQueryInput.value = chip.getAttribute(`data-label-${currentLang}`).replace(/^[^\s]+\s/, "");
    handleAskAI(q);
  });
});

timeFilter.addEventListener("change", applyFilters);
tagFilter.addEventListener("change", applyFilters);
resetFiltersBtn.addEventListener("click", () => {
  timeFilter.value = "";
  tagFilter.value = "";
  aiQueryInput.value = "";
  aiResponseBox.classList.add("hidden");
  applyFilters();
});

showMoreBtn.addEventListener("click", () => {
  pageOffset = pageOffset + 3 >= currentList.length ? 0 : pageOffset + 3;
  renderCurrentList();
});

toggleRecentBtn.addEventListener("click", () => {
  includeRecentDishes = !includeRecentDishes;
  updateRecentToggleUI();
  applyFilters();
});

clearPlanBtn.addEventListener("click", () => {
  tonightPlan = null;
  localStorage.removeItem("aai_tonight_plan");
  renderTonightPlan();
});

document.querySelectorAll(".nav-tab").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
});

// Online Food Photo Fetcher (100% free Wikimedia batch API, cached for 7 days, instant offline fallback)
function refreshVisibleDishImages() {
  document.querySelectorAll("img.dish-photo[data-dish-id]").forEach((img) => {
    const id = img.getAttribute("data-dish-id");
    const onlineUrl = onlineImageMap[id];
    if (onlineUrl && img.src !== onlineUrl) {
      img.src = onlineUrl;
    }
  });
}

async function fetchOnlineDishPhotos() {
  if (!navigator.onLine) return;
  const isFresh =
    onlineImageCache &&
    onlineImageCache.ts &&
    Date.now() - onlineImageCache.ts < SEVEN_DAYS_MS &&
    Object.keys(onlineImageMap).length >= MAHARASHTRIAN_DISHES.length;
  if (isFresh) return;

  const wikiDishes = MAHARASHTRIAN_DISHES.filter((d) => d.imageSource && d.imageSource.wiki);
  const commonsDishes = MAHARASHTRIAN_DISHES.filter((d) => d.imageSource && d.imageSource.commons);
  const nextMap = { ...onlineImageMap };

  const tasks = [];

  if (wikiDishes.length > 0) {
    const wikiTitles = wikiDishes.map((d) => d.imageSource.wiki).join("|");
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&redirects=1&titles=${encodeURIComponent(wikiTitles)}&prop=pageimages&pithumbsize=500&format=json&origin=*`;
    tasks.push(
      fetch(wikiUrl)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || !data.query || !data.query.pages) return;
          const normMap = {};
          (data.query.normalized || []).forEach((n) => { normMap[n.from] = n.to; });
          const redirMap = {};
          (data.query.redirects || []).forEach((r) => { redirMap[r.from] = r.to; });
          const titleToThumb = {};
          Object.values(data.query.pages).forEach((p) => {
            if (p.thumbnail && p.thumbnail.source) {
              titleToThumb[p.title] = p.thumbnail.source;
            }
          });
          wikiDishes.forEach((d) => {
            const raw = d.imageSource.wiki;
            const t1 = normMap[raw] || raw.replace(/_/g, " ");
            const t2 = redirMap[t1] || t1;
            if (titleToThumb[t2]) nextMap[d.id] = titleToThumb[t2];
          });
        })
        .catch(() => {})
    );
  }

  if (commonsDishes.length > 0) {
    const commonsTitles = commonsDishes.map((d) => d.imageSource.commons).join("|");
    const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(commonsTitles)}&prop=imageinfo&iiprop=url&iiurlwidth=500&format=json&origin=*`;
    tasks.push(
      fetch(commonsUrl)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || !data.query || !data.query.pages) return;
          const titleToUrl = {};
          Object.values(data.query.pages).forEach((p) => {
            const src = p.imageinfo && p.imageinfo[0] && (p.imageinfo[0].thumburl || p.imageinfo[0].url);
            if (src) titleToUrl[p.title] = src;
          });
          commonsDishes.forEach((d) => {
            const src = titleToUrl[d.imageSource.commons];
            if (src) nextMap[d.id] = src;
          });
        })
        .catch(() => {})
    );
  }

  await Promise.all(tasks);
  if (Object.keys(nextMap).length > 0) {
    onlineImageMap = nextMap;
    onlineImageCache = { ts: Date.now(), map: nextMap };
    try {
      localStorage.setItem(ONLINE_IMG_CACHE_KEY, JSON.stringify(onlineImageCache));
    } catch (_) {}
    refreshVisibleDishImages();
  }
}

// Init
applyLanguage();
applyFilters();
fetchOnlineDishPhotos();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
