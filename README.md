# CatNap TV

A tablet-friendly streaming launcher prototype with app shortcuts, local settings persistence, theme selection, favorites, and a local command assistant.

## Run locally
Service workers and installable PWA features require HTTPS or localhost. You can use a static host with HTTPS (for example, a personal web hosting service) or run a local development server.

For a quick local test with Python installed:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Add to iPad
1. Host the folder on an HTTPS website.
2. Open that website in Safari on the iPad.
3. Tap Share, then Add to Home Screen.
4. Enable “Open as Web App” if that option appears.
5. Launch CatNap TV from the new Home Screen icon.

## Current capabilities
- Home, Apps, Live TV, CatNap AI, and Settings pages
- Shortcuts to YouTube, Netflix, Prime Video, Disney+, Hulu, Spotify, Apple TV, and Twitch
- Local preferences saved in browser storage
- Theme and favorite-app settings
- Local assistant commands for app launching and navigation
- Offline shell caching after first successful load

## Important limitations
- This is a web app, not a replacement for iPadOS.
- App shortcuts open streaming services in a new browser tab/window. They do not embed or unlock paid streaming content.
- Live TV requires a legitimate provider integration.
- The included assistant is a local command parser, not a connected generative AI model.

## Real AI upgrade
For generative AI, add a server-side endpoint and keep provider API credentials on the server only. Never put API keys in `app.js`, HTML, or any browser-delivered file. A parent/guardian should manage any paid AI service account and billing. Do not collect face data or other unnecessary personal information.
