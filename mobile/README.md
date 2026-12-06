# bolt.diy – Android APK

This folder builds an installable Android APK (Capacitor WebView) that opens **your deployed bolt.diy** URL.

## Why a URL is needed
bolt.diy is a server-rendered app (the `/api/*` routes run on a server / Cloudflare), so it can't be bundled as pure static files into an APK. Deploy it first (Cloudflare, Docker/VPS, etc.), then point the APK at that URL.

## Build on GitHub
1. Push this repo to GitHub.
2. (Optional) Repo → Settings → Secrets and variables → Actions → **Variables** → add `APP_URL` = `https://your-bolt-url`.
3. Repo → **Actions** → **Build Android APK** → **Run workflow** (enter the URL if you didn't set `APP_URL`).
4. When it finishes, open the run → **Artifacts** → download `bolt-diy-apk` → unzip → `bolt-diy.apk`.
5. Copy to phone → install (allow "Install unknown apps").

Pushing a tag like `apk-v1.0.0` also attaches the APK to a GitHub Release.

## Notes
- The APK is a **debug-signed** build: fine for installing/sharing, not for Play Store.
- bolt.diy's in-browser WebContainer (run/preview code) needs desktop Chromium features and generally does **not** work inside an Android WebView. Chat, model settings, and code generation UI work as usual.
