# RewaTalk

Modern random video calling and AI chat platform — React Native (Expo) + Node.js backend.

## Free tier (default)

RewaTalk runs at **$0** with demo AI, mock video, and demo wallet. See [FREE_TIER.md](./FREE_TIER.md).

## Quick start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Free disk space for `node_modules` (~500MB+)

### Mobile app

```bash
cd rewatalk
npm install
npm start
```

Press `a` for Android emulator or scan QR with Expo Go.

### Backend

```bash
cd ../rewatalk-backend
cp .env.example .env
npm install
npm run dev
```

Update `app.json` → `extra.apiUrl` and `extra.socketUrl` to your machine IP when testing on a physical device.

## Project structure

```
rewatalk/
  src/
    components/     # GlassCard, GradientButton, Avatar, etc.
    screens/        # All app screens
    navigation/     # React Navigation stacks & tabs
    store/          # Zustand (auth, match, AI)
    services/       # API, Socket.io, Agora
    theme/          # Colors, typography, gradients
    types/
    constants/
```

## Features

- Random video match + swipe-to-skip (gesture handler)
- Rewa AI chat with personality modes
- Live messaging with translation toggle
- Wallet, coins, daily rewards, referrals
- Premium subscriptions UI
- Dark neon purple glassmorphism UI
- Demo mode when backend is offline

## Production builds

### Android

```bash
npx expo prebuild
cd android && ./gradlew assembleRelease
```

### iOS (macOS)

```bash
npx expo prebuild
cd ios && xcodebuild -workspace RewaTalk.xcworkspace -scheme RewaTalk
```

Or use EAS Build:

```bash
npm install -g eas-cli
eas build --platform all
```

## Configuration

| Key | Description |
|-----|-------------|
| `AGORA_APP_ID` | Agora.io RTC app ID |
| `OPENAI_API_KEY` | Rewa AI (backend) |
| `MONGODB_URI` | Database |
| `JWT_SECRET` | Auth tokens |
| `FIREBASE_*` | Auth & FCM (optional) |

## Security

- JWT auth, rate limiting, helmet on API
- Report/block endpoints
- Input validation & sanitization
- Never commit `.env` files
