# Setlistd 🎵

**Letterboxd for concerts** - Track, rate, and share your concert experiences.

## Overview

Setlistd is an MVP app that allows music lovers to:
- 📅 Log concerts they've attended
- ⭐ Rate concerts out of 5 stars
- 📝 Write reviews
- 👥 Connect with friends
- 🔍 Discover new concerts and artists

## Tech Stack

- **Frontend:** React, Tailwind CSS
- **Backend:** Firebase (Auth, Firestore)
- **API:** Setlist.fm API
- **Deployment:** Vercel

## Project Status

🚧 **Planning Phase** - Ready for implementation

See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for detailed planning documentation.

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Firebase account
- Setlist.fm API key ([Get one here](https://www.setlist.fm/settings/api))

### Setup Instructions

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Firebase:**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Google Authentication
   - Create a Firestore database
   - Copy your Firebase config

3. **Set up environment variables:**
   Create a `.env.local` file:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_SETLIST_FM_API_KEY=your_setlist_api_key
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

## Design System

### Color Palette

- **Stage Black** (`#0D0C1D`) - Background
- **Electric Violet** (`#C934E3`) - Primary accent, active states
- **Laser Green** (`#37FF8C`) - Success, positive feedback
- **Setlist White** (`#EDEDED`) - Primary text
- **Backstage Gray** (`#7A788E`) - Secondary text

### Typography

- **Body:** Inter
- **Headers:** Rajdhani or Electrolize

## Project Structure

```
setlistd/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Main page components
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API and Firebase services
│   ├── utils/          # Utility functions
│   └── context/        # React Context providers
├── PROJECT_PLAN.md     # Detailed project plan
└── IMPLEMENTATION_CHECKLIST.md  # Implementation tracker
```

## Core Features (MVP)

1. ✅ User Authentication via Google
2. ✅ Dashboard with concert search
3. ✅ Log concerts with rating and review
4. ✅ View logged concerts in profile
5. ✅ Friend system

## Documentation

- **[PROJECT_PLAN.md](./PROJECT_PLAN.md)** - Comprehensive project planning document
- **[IMPLEMENTATION_CHECKLIST.md](./IMPLEMENTATION_CHECKLIST.md)** - Step-by-step implementation checklist

## License

[Add your license here]

---

**Built with ❤️ for music lovers**

