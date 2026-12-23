// UI Controller for Aai's Dinner Planner

const aiQueryInput = document.getElementById("ai-query");
const askAiBtn = document.getElementById("ask-ai-btn");
const surpriseBtn = document.getElementById("surprise-btn");
const aiResponseBox = document.getElementById("ai-response-box");
const aiResponseText = document.getElementById("ai-response-text");
const dishesGrid = document.getElementById("dishes-grid");
const resultsHeading = document.getElementById("results-heading");
const timeFilter = document.getElementById("time-filter");
const tagFilter = document.getElementById("tag-filter");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const tonightPlanBanner = document.getElementById("tonight-plan");
const planDishName = document.getElementById("plan-dish-name");
const planDishPair = document.getElementById("plan-dish-pair");
const clearPlanBtn = document.getElementById("clear-plan-btn");

let favorites = JSON.parse(localStorage.getItem("aai_favorites") || "[]");
let tonightPlan = JSON.parse(localStorage.getItem("aai_tonight_plan") || "null");

function formatMarkdownBold(text) {
  return text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
}

function renderTonightPlan() {
  if (!tonightPlan) {
    tonightPlanBanner.classList.add("hidden");
    return;
  }
  planDishName.textContent = `${tonightPlan.name} (${tonightPlan.marathi})`;
  planDishPair.textContent = `Serve with: ${tonightPlan.pairWith.join(", ")} • ⏱️ ${tonightPlan.prepTime} mins`;
  tonightPlanBanner.classList.remove("hidden");
}

function setTonightPlan(dish) {
  tonightPlan = dish;
  localStorage.setItem("aai_tonight_plan", JSON.stringify(dish));
  renderTonightPlan();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleFavorite(dishId) {
  if (favorites.includes(dishId)) {
    favorites = favorites.filter((id) => id !== dishId);
  } else {
    favorites.push(dishId);
  }
  localStorage.setItem("aai_favorites", JSON.stringify(favorites));
  applyFilters();
}

function renderDishes(dishes) {
  dishesGrid.innerHTML = "";
  if (dishes.length === 0) {
    dishesGrid.innerHTML = `<p style="color: var(--muted);">No dishes match these filters. Try resetting!</p>`;
    return;
  }

  dishes.forEach((dish) => {
    const isFav = favorites.includes(dish.id);
    const card = document.createElement("div");
    card.className = "dish-card";
    card.innerHTML = `
      <div>
        <div class="dish-top">
          <div>
            <h3>${dish.name}</h3>
            <div class="dish-marathi">${dish.marathi}</div>
          </div>
          <button class="fav-btn" title="Save to Mom's Favorites" data-id="${dish.id}">
            ${isFav ? "❤️" : "🤍"}
          </button>
        </div>
        <div class="dish-meta">
          <span class="meta-pill">⏱️ ${dish.prepTime} mins</span>
          <span class="meta-pill">🌶️ ${dish.spice}</span>
          <span class="meta-pill">${dish.category}</span>
        </div>
        <p class="dish-detail"><strong>Ingredients:</strong> ${dish.ingredients.join(", ")}</p>
        <p class="dish-detail"><strong>Pair with:</strong> ${dish.pairWith.join(", ")}</p>
        <div class="dish-tip">💡 <strong>Aai's Tip:</strong> ${dish.tip}</div>
      </div>
      <button class="select-dinner-btn" data-id="${dish.id}">✅ Make This Tonight</button>
    `;

    card.querySelector(".fav-btn").addEventListener("click", () => toggleFavorite(dish.id));
    card.querySelector(".select-dinner-btn").addEventListener("click", () => setTonightPlan(dish));
    dishesGrid.appendChild(card);
  });
}

function handleAskAI(customQuery) {
  const query = typeof customQuery === "string" ? customQuery : aiQueryInput.value.trim();
  if (!query) {
    handleSurpriseMe();
    return;
  }

  const maxTime = timeFilter.value ? Number(timeFilter.value) : null;
  const tag = tagFilter.value && tagFilter.value !== "favorites" ? tagFilter.value : null;

  const { reply, picks } = askAaiAI(query, { maxTime, tag });
  aiResponseText.innerHTML = formatMarkdownBold(reply);
  aiResponseBox.classList.remove("hidden");

  if (picks.length > 0) {
    resultsHeading.textContent = `AI Top Picks for "${query}"`;
    renderDishes(picks);
  }
}

function handleSurpriseMe() {
  const { main, sides, greeting } = getTodaysSpecialThali();
  aiResponseText.innerHTML = formatMarkdownBold(
    `${greeting} How about **${main.name}** (${main.marathi})? It takes **${main.prepTime} mins** and pairs wonderfully with **${sides.join(", ")}**.`
  );
  aiResponseBox.classList.remove("hidden");
  resultsHeading.textContent = "Tonight's Surprise Pick";
  renderDishes([main]);
}

function applyFilters() {
  let filtered = [...MAHARASHTRIAN_DISHES];
  const maxTime = timeFilter.value ? Number(timeFilter.value) : null;
  const tag = tagFilter.value;

  if (maxTime) {
    filtered = filtered.filter((d) => d.prepTime <= maxTime);
  }
  if (tag === "favorites") {
    filtered = filtered.filter((d) => favorites.includes(d.id));
  } else if (tag) {
    filtered = filtered.filter((d) => d.tags.includes(tag));
  }

  resultsHeading.textContent = `Maharashtrian Dinner Ideas (${filtered.length})`;
  renderDishes(filtered);
}

// Event Listeners
askAiBtn.addEventListener("click", () => handleAskAI());
aiQueryInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAskAI();
});
surpriseBtn.addEventListener("click", handleSurpriseMe);

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.getAttribute("data-query");
    aiQueryInput.value = q;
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

clearPlanBtn.addEventListener("click", () => {
  tonightPlan = null;
  localStorage.removeItem("aai_tonight_plan");
  renderTonightPlan();
});

// Initial render
renderTonightPlan();
applyFilters();
