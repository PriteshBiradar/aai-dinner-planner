// UI Controller for Aai's Dinner Planner (Step 1: Home Screen, Greeting, Language Toggle, 3 Suggestions, Bottom Tabs)

const UI_STRINGS = {
  mr: {
    greeting: "नमस्कार, सोनूची मम्मी! 🙏",
    subGreeting: "आज रात्री जेवणात काय बनवायचं?",
    langBtn: "English",
    planLabel: "✅ सोनूची मम्मी, आजच्या जेवणाचा बेत ठरला!",
    changeBtn: "बदला",
    askHeading: "आज काय बनवायचं?",
    askSub: "साहित्य किंवा मूड लिहा — ३ झटपट पर्याय मिळतील.",
    queryPlaceholder: "उदा. झटपट, बटाटा, भेंडी, उपवास, हलकं...",
    askBtn: "सुचवा ✨",
    voiceBtn: "🎤 बोला",
    voiceListening: "🎙️ ऐकत आहे... मराठीत बोला",
    voiceUnsupported: "या ब्राउझरमध्ये आवाज ओळख उपलब्ध नाही — कृपया खाली टाइप करा.",
    voiceError: "आवाज ऐकू आला नाही — कृपया पुन्हा बोला किंवा टाइप करा.",
    surpriseBtn: "🎲 मला सरप्राइज द्या",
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
    cookedRecentlyTag: "५ दिवसांत बनवला"
  },
  en: {
    greeting: "Hello, Sonu chi Mummy! 🙏",
    subGreeting: "What should we make for dinner tonight?",
    langBtn: "मराठी",
    planLabel: "✅ Sonu chi Mummy, tonight's dinner is set!",
    changeBtn: "Change",
    askHeading: "What's for dinner tonight?",
    askSub: "Type an ingredient or mood — get 3 easy ideas.",
    queryPlaceholder: "e.g. quick, batata, bhendi, upvas, light...",
    askBtn: "Suggest ✨",
    voiceBtn: "🎤 Speak",
    voiceListening: "🎙️ Listening... please speak now",
    voiceUnsupported: "Voice input isn't supported here — please type below.",
    voiceError: "Could not hear clearly — try again or type below.",
    surpriseBtn: "🎲 Surprise Me",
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
    cookedRecentlyTag: "Cooked recently"
  }
};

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
let currentLang = localStorage.getItem("aai_lang") || "mr";
let currentTab = "today";
let favorites = JSON.parse(localStorage.getItem("aai_favorites") || "[]");
let tonightPlan = JSON.parse(localStorage.getItem("aai_tonight_plan") || "null");
let cookHistory = JSON.parse(localStorage.getItem("aai_cook_history") || "{}");
let includeRecentDishes = false;
let currentList = [];
let pageOffset = 0;

function isCookedRecently(dishId) {
  const ts = cookHistory[dishId];
  return Boolean(ts && Date.now() - ts < FIVE_DAYS_MS);
}

function getEligiblePool() {
  if (includeRecentDishes) return [...MAHARASHTRIAN_DISHES];
  const fresh = MAHARASHTRIAN_DISHES.filter((d) => !isCookedRecently(d.id));
  return fresh.length > 0 ? fresh : [...MAHARASHTRIAN_DISHES];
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
  resetFiltersBtn.textContent = t("resetBtn");
  showMoreBtn.textContent = t("showMore");

  document.getElementById("week-heading").textContent = t("weekHeading");
  document.getElementById("week-placeholder-text").textContent = t("weekPlaceholder");
  document.getElementById("fav-heading").textContent = t("favHeading");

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
  renderFavoritesTab();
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

function createDishCard(dish) {
  const isFav = favorites.includes(dish.id);
  const card = document.createElement("article");
  card.className = "dish-card";
  card.innerHTML = `
    <div class="dish-top">
      <div>
        <h3 class="dish-title">${getDishTitle(dish)}</h3>
        <div class="dish-subtitle">${getDishSubtitle(dish)}</div>
      </div>
      <button class="fav-btn" type="button" aria-label="Favorite" data-id="${dish.id}">
        ${isFav ? "❤️" : "🤍"}
      </button>
    </div>
    <div class="dish-meta">
      <span class="meta-pill">⏱️ ${dish.prepTime} ${t("minsUnit")}</span>
      <span class="meta-pill">🌶️ ${dish.spice}</span>
    </div>
    <p><strong>${t("ingredientsLabel")}</strong> ${dish.ingredients.join(", ")}</p>
    <p><strong>${t("pairLabel")}</strong> ${dish.pairWith.join(", ")}</p>
    <div class="dish-tip">${t("tipLabel")} ${dish.tip}</div>
    <div class="card-actions">
      <button class="btn-outline view-steps-btn" type="button" data-id="${dish.id}">${t("viewStepsBtn")}</button>
      <button class="btn-primary select-dinner-btn" type="button" data-id="${dish.id}">${t("makeTonight")}</button>
    </div>
  `;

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

function handleAskAI(customQuery) {
  const query = typeof customQuery === "string" ? customQuery : aiQueryInput.value.trim();
  if (!query) {
    handleSurpriseMe();
    return;
  }

  const maxTime = timeFilter.value ? Number(timeFilter.value) : null;
  const tag = tagFilter.value || null;

  const { reply, picks } = askAaiAI(query, { maxTime, tag, lang: currentLang, pool: getEligiblePool() });
  aiResponseText.innerHTML = formatMarkdownBold(reply);
  aiResponseBox.classList.remove("hidden");

  if (picks.length > 0) {
    resultsHeading.textContent = `${t("resultsAiPrefix")}: "${query}"`;
    currentList = picks;
    pageOffset = 0;
    renderCurrentList();
  }
}

function handleSurpriseMe() {
  const { main, sides, greeting } = getTodaysSpecialThali(getEligiblePool(), currentLang);
  const displayTitle = getDishTitle(main);
  aiResponseText.innerHTML = formatMarkdownBold(
    `${greeting} **${displayTitle}** (${main.prepTime} ${t("minsUnit")}) — ${t("serveWithPrefix")} **${sides.join(", ")}**`
  );
  aiResponseBox.classList.remove("hidden");
  resultsHeading.textContent = t("resultsSurprise");
  currentList = [main];
  pageOffset = 0;
  renderCurrentList();
}

function applyFilters() {
  let filtered = getEligiblePool();
  const maxTime = timeFilter.value ? Number(timeFilter.value) : null;
  const tag = tagFilter.value;

  if (maxTime) {
    filtered = filtered.filter((d) => d.prepTime <= maxTime);
  }
  if (tag) {
    filtered = filtered.filter((d) => d.tags.includes(tag));
  }

  resultsHeading.textContent = t("resultsToday");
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
  if (tabName === "favorites") renderFavoritesTab();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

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

// Init
applyLanguage();
applyFilters();
