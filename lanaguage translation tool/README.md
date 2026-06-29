# Translation Tool

This is a minimal translation web app with a Node.js backend proxying requests to Microsoft Translator Text API and a small frontend UI.

Features:
- Enter source text, choose source and target languages.
- Uses Microsoft Translator (server-side) to keep your key secret.
- Copy translated text and speak it using the browser Speech API.

Setup
1. Install Node.js (v16+ recommended).
2. Copy `.env.example` to `.env` and set `TRANSLATOR_KEY` and `TRANSLATOR_REGION`.
   - Get a key from Azure: create a "Translator" resource in Azure Portal.

Commands
```
npm install
npm start
```

Open http://localhost:3000 in your browser.

Notes
- The server exposes `/api/translate` which forwards requests to Microsoft Translator Text API. Keep your key secret in `.env`.
- If you prefer an open/free alternative, you can point the server to a LibreTranslate instance and adapt the request format.
