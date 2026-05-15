# RewaTalk — Free Tier

Everything works at **$0/month** with these defaults.

## What's included (free)

| Feature | Free solution |
|---------|----------------|
| Rewa AI | Built-in demo AI (personality-aware) |
| Video calls | Demo UI (mock camera view) |
| Auth & profiles | Local API + MongoDB (local or Atlas M0) |
| Matchmaking | Socket.io on your machine |
| Coins & premium | Demo only — no real payments |
| Push notifications | Optional later (Expo free tier) |

## Quick start (free)

```powershell
# Backend
cd rewatalk-backend
copy .env.example .env
npm install
npm run dev

# App
cd ..\rewatalk
copy .env.example .env
npm start
```

No API keys required.

## Optional free upgrades

1. **Smarter AI (still free)** — [Groq](https://console.groq.com)
   ```env
   AI_PROVIDER=groq
   GROQ_API_KEY=gsk_...
   ```

2. **Real video (10k min/month free)** — [Agora](https://console.agora.io)
   ```env
   AGORA_APP_ID=...
   ```
   Set `EXPO_PUBLIC_AGORA_APP_ID` in the app `.env`.

3. **Cloud database (512MB free)** — [MongoDB Atlas](https://www.mongodb.com/atlas) M0 cluster

## Disable free tier later

```env
FREE_TIER=false
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
```
