# आईचा डिनर प्लॅनर — Aai's Dinner Planner

A 100% free, offline-first Maharashtrian dinner planner PWA built with vanilla HTML, CSS, and JavaScript for Mom's Android phone.

## Features
- **Marathi by Default + Toggle:** `मराठी / English` toggle remembered in `localStorage`.
- **Voice Input (`mr-IN`) & Devanagari AI:** Speak or type in Marathi, Hinglish, or English.
- **Instant Offline Results + Optional Free Gemini AI:** Immediately shows offline recommendations and optionally upgrades via a Cloudflare Worker (`gemini-4-hydrogen` → `gemini-3.8-flash` → `gemini-3.1-flash-lite`) within 8 seconds, with daily caching.
- **Step-by-Step Recipe View:** Ingredient checklist, cooking tip, serving pairings, Read Aloud (`speechSynthesis`), and screen Wake Lock.
- **5-Day Cook History & WhatsApp Share:** Hides dishes cooked in the last 5 days and shares tonight's dinner on WhatsApp in one tap.
- **What's in My Fridge Picker:** Tap ingredients you have and rank dishes by fewest missing items.
- **Weekly Planner, Grocery List & Upvas Mode:** 7-day plan with 1-tap swap, aggregated grocery checklist, and manual Upvas filter.

---

## 1. Free HTTPS Hosting (Pick Any One)

### Option A: Cloudflare Pages (Recommended, Free)
1. Push this folder to a GitHub repository (or upload directly in the Cloudflare dashboard).
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** (or **Direct Upload**).
3. Build command: *(leave empty)*, Output directory: `/` (root).
4. Deploy — you get a free `https://<project>.pages.dev` URL.

### Option B: GitHub Pages (Free)
1. Push this folder to a GitHub repo.
2. Open **Settings → Pages → Deploy from branch (`main` / `/root`)**.
3. Wait 1–2 minutes for your `https://<username>.github.io/<repo>/` URL.

---

## 2. Optional Free-Tier Gemini AI Worker Setup (Cloudflare Workers)
Your Gemini API key is **never** stored in client code or Git—it lives only as a Cloudflare secret (`GEMINI_KEY`).

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/) (no billing account or credit card needed).
2. Install Wrangler and log in:
   ```bash
   cd worker
   npx wrangler login
   ```
3. Store your secret key:
   ```bash
   npx wrangler secret put GEMINI_KEY
   ```
4. Deploy the Worker:
   ```bash
   npx wrangler deploy
   ```
5. Copy your deployed `https://aai-dinner-ai-worker.<your-subdomain>.workers.dev` URL.
6. In the app, open the **आठवडा (Week)** tab → expand **⚙️ मोफत AI सेटिंग (ऐच्छिक)** → paste the URL and tap **जतन करा (Save)**.

---

## 3. Install on Mom's Android Phone

### Option A: Install Directly as a PWA (Fastest)
1. Open the hosted `https://...` URL in **Google Chrome** on her Android phone.
2. Tap the **⋮** menu (top-right) → **Add to Home screen** / **Install app**.
3. Tap **Install**. The **आईचा डिनर** icon will appear on her home screen and launch full-screen, working even without mobile data.

### Option B: Download a Free Standalone `.apk` (Built Automatically by GitHub Actions)
This repo includes `.github/workflows/build-apk.yml`, which builds a free Capacitor Android `.apk` in the cloud without needing Android Studio on your PC:
1. Create a free repository on GitHub (e.g. `aai-dinner-planner`).
2. Push this folder to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/aai-dinner-planner.git
   git push -u origin main
   ```
3. Open your GitHub repo → **Actions** tab → click the latest **Build Android APK (Free)** run.
4. Under **Artifacts**, download **aai-dinner-planner-apk** (unzip it to get `app-debug.apk`).
5. Send `app-debug.apk` to your mom's Android phone and tap it to install (allow "Install unknown apps" for Chrome/Files if prompted).

