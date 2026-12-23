// Cloudflare Worker for Aai's Dinner Planner (Free Tier Gemini Fallback Chain)
// Secret required: GEMINI_KEY (set via `npx wrangler secret put GEMINI_KEY`)
// Models tried in order: gemini-4-hydrogen -> gemini-3.8-flash -> gemini-3.1-flash-lite

const FREE_MODEL_CHAIN = [
  "gemini-4-hydrogen",
  "gemini-3.8-flash",
  "gemini-3.1-flash-lite"
];

const TOTAL_DEADLINE_MS = 8000;

function corsHeaders(origin = "*") {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8"
  };
}

async function callGeminiModel(modelId, apiKey, prompt, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.3,
          maxOutputTokens: 220
        }
      })
    });

    if (!res.ok) {
      let errMsg = "";
      try {
        const errJson = await res.json();
        errMsg = errJson?.error?.message || "";
      } catch (_) {}
      return { ok: false, status: res.status, errMsg: errMsg.slice(0, 140) };
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const parsed = JSON.parse(rawText);
    return { ok: true, parsed };
  } catch (e) {
    return { ok: false, status: 0, errMsg: e?.name === "AbortError" ? "timeout" : "parse_or_net_err" };
  } finally {
    clearTimeout(timer);
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: corsHeaders()
      });
    }

    if (!env.GEMINI_KEY) {
      return new Response(JSON.stringify({ fallback: true, reason: "missing_key" }), {
        status: 200,
        headers: corsHeaders()
      });
    }

    let body;
    try {
      body = await request.json();
    } catch (_) {
      return new Response(JSON.stringify({ fallback: true, reason: "invalid_json" }), {
        status: 400,
        headers: corsHeaders()
      });
    }

    const query = String(body.query || "").slice(0, 180).trim();
    const lang = body.lang === "en" ? "en" : "mr";
    const dishes = Array.isArray(body.dishes) ? body.dishes.slice(0, 30) : [];
    const allowedIds = new Set(dishes.map((d) => d.id));

    if (!query || dishes.length === 0) {
      return new Response(JSON.stringify({ fallback: true, reason: "empty_input" }), {
        status: 200,
        headers: corsHeaders()
      });
    }

    // Daily Cloudflare Edge Cache to save Free Tier quota
    const today = new Date().toISOString().slice(0, 10);
    const catalogKey = dishes.map((d) => d.id).join(",");
    const cacheUrl = new URL(request.url);
    cacheUrl.searchParams.set("d", today);
    cacheUrl.searchParams.set("l", lang);
    cacheUrl.searchParams.set("q", query.toLowerCase());
    cacheUrl.searchParams.set("c", String(catalogKey.length));
    const cacheRequest = new Request(cacheUrl.toString(), { method: "GET" });
    const cache = caches.default;

    const cached = await cache.match(cacheRequest);
    if (cached) {
      return new Response(cached.body, {
        status: 200,
        headers: { ...corsHeaders(), "X-Cache": "HIT" }
      });
    }

    const dishListText = dishes
      .map((d) => `- id: "${d.id}" | name: "${d.name}" (${d.marathi}) | time: ${d.prepTime}m | tags: ${(d.tags || []).join(",")} | ingredients: ${(d.ingredients || []).join(",")}`)
      .join("\n");

    const replyLang = lang === "mr" ? "Marathi (Devanagari)" : "simple English";
    const prompt = [
      "You are a Maharashtrian home-cooking assistant.",
      "Choose up to 3 best matching dish IDs ONLY from the list below.",
      "Never invent a dish ID not in the list. Do not include personal names.",
      `Respond ONLY with valid JSON: {"dishIds":["id1","id2","id3"],"reason":"1 short friendly sentence in ${replyLang}"}`,
      "",
      `User request: ${query}`,
      "",
      "Available dishes:",
      dishListText
    ].join("\n");

    const deadline = Date.now() + TOTAL_DEADLINE_MS;
    const attempts = [];

    for (const modelId of FREE_MODEL_CHAIN) {
      const remaining = deadline - Date.now();
      if (remaining <= 400) break;

      const perModelTimeout = Math.min(3500, remaining);
      const result = await callGeminiModel(modelId, env.GEMINI_KEY, prompt, perModelTimeout);

      if (result.ok && result.parsed && Array.isArray(result.parsed.dishIds)) {
        const validIds = result.parsed.dishIds.filter((id) => allowedIds.has(id)).slice(0, 3);
        if (validIds.length > 0) {
          const payload = JSON.stringify({
            fallback: false,
            model: modelId,
            dishIds: validIds,
            reason: typeof result.parsed.reason === "string" ? result.parsed.reason.slice(0, 220) : ""
          });

          const response = new Response(payload, {
            status: 200,
            headers: {
              ...corsHeaders(),
              "Cache-Control": "public, max-age=86400"
            }
          });
          ctx.waitUntil(cache.put(cacheRequest, response.clone()));
          return response;
        }
        attempts.push({ model: modelId, status: 200, errMsg: "invalid_ids" });
      } else {
        attempts.push({ model: modelId, status: result.status, errMsg: result.errMsg || "" });
      }
    }

    return new Response(JSON.stringify({ fallback: true, reason: "chain_exhausted_or_timeout", attempts }), {
      status: 200,
      headers: corsHeaders()
    });
  }
};
