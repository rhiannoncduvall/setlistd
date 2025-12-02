# Setlistd MVP - Project Plan

## Project Overview

**Project Name:** Setlistd  
**Tagline:** Letterboxd for concerts  
**Status:** Planning Phase  
**Tech Stack:** React, React Native, Tailwind CSS, Firebase, Setlist.fm API, Vercel

---

## 1. Project Structure

### Recommended File Structure

```
setlistd/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Buttons, inputs, cards, etc.
│   │   ├── concert/         # Concert-specific components
│   │   └── user/            # User profile components
│   ├── pages/               # Main page components
│   │   ├── Landing.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ConcertDetail.jsx
│   │   ├── LogConcert.jsx
│   │   ├── Profile.jsx
│   │   └── Friends.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useConcerts.js
│   │   └── useSetlistAPI.js
│   ├── services/            # API and Firebase services
│   │   ├── firebase.js      # Firebase config & initialization
│   │   ├── auth.js          # Authentication service
│   │   ├── concerts.js      # Concert data service
│   │   ├── users.js         # User data service
│   │   └── setlistAPI.js    # Setlist.fm API wrapper
│   ├── utils/               # Utility functions
│   │   ├── constants.js     # Color palette, typography
│   │   └── helpers.js       # Helper functions
│   ├── context/             # React Context providers
│   │   └── AuthContext.jsx
│   ├── App.jsx              # Main app component
│   └── index.js             # Entry point
├── public/
│   └── index.html
├── tailwind.config.js       # Tailwind configuration
├── firebase.json            # Firebase config
├── package.json
└── README.md
```

---

## 2. Feature Breakdown

### Feature A: User Authentication via Google
**Priority:** P0 (Critical Path)

**Implementation:**
- Firebase Authentication with Google provider
- Auth context provider for global state
- Protected routes
- User profile creation on first sign-in

**Components:**
- `AuthContext.jsx` - Global auth state
- `GoogleSignIn.jsx` - Sign-in button component
- `ProtectedRoute.jsx` - Route wrapper for auth

**Firebase Setup:**
- Enable Google Authentication in Firebase Console
- Configure OAuth consent screen

---

### Feature B: Main Dashboard with Search
**Priority:** P0 (Critical Path)

**Implementation:**
- Fetch popular tours from Setlist.fm API
- Search functionality for tours/artists/shows
- Display concert cards in grid/list view
- Navigation to concert detail page

**Components:**
- `Dashboard.jsx` - Main dashboard page
- `ConcertCard.jsx` - Individual concert card
- `SearchBar.jsx` - Search input component
- `PopularTours.jsx` - Popular tours section

**API Integration:**
- Setlist.fm API endpoints:
  - `/search/setlists` - Search for setlists
  - `/search/artists` - Search for artists
  - `/artist/{mbid}/setlists` - Get artist setlists

**Data Flow:**
1. On mount: Fetch popular/recent setlists
2. On search: Query Setlist.fm API
3. Display results with concert cards
4. Click card → Navigate to ConcertDetail

---

### Feature C: Log Concert with Rating & Review
**Priority:** P0 (Critical Path)

**Implementation:**
- Form to log attended concert
- 5-star rating component
- Text review input
- Save to Firebase Firestore

**Components:**
- `LogConcert.jsx` - Log concert page/form
- `StarRating.jsx` - 5-star rating component
- `ReviewForm.jsx` - Review text input

**Data Structure:**
```javascript
{
  id: string (auto-generated),
  setlistfm_id: string,
  user_id: string,
  event_date: timestamp,
  rating: number (1-5),
  review: string,
  created_at: timestamp,
  artist_name: string,
  venue_name: string,
  venue_city: string,
  venue_country: string
}
```

**User Flow:**
1. User views ConcertDetail page
2. Clicks "Log This Concert" button
3. Fills out rating and review
4. Saves to Firestore `concerts` collection

---

### Feature D: View Logged Concerts in Profile
**Priority:** P0 (Critical Path)

**Implementation:**
- Fetch user's logged concerts from Firestore
- Display chronologically (most recent first)
- Show rating, review, concert details
- Link back to concert detail page

**Components:**
- `Profile.jsx` - User profile page
- `LoggedConcertCard.jsx` - Display logged concert
- `ConcertList.jsx` - List of logged concerts

**Data Query:**
- Firestore query: `concerts` collection
- Filter: `user_id == currentUser.id`
- Order: `event_date DESC` or `created_at DESC`

---

### Feature E: Friend System
**Priority:** P1 (Important but can be simplified for MVP)

**Implementation:**
- Search users by display name
- Send friend requests
- Accept/reject friend requests
- View friends' logged concerts

**Components:**
- `Friends.jsx` - Friends page
- `UserSearch.jsx` - Search users component
- `FriendRequest.jsx` - Friend request component
- `FriendsList.jsx` - Display friends

**Data Structure:**
```javascript
// friends collection
{
  id: string,
  user_id: string,
  friend_id: string,
  status: 'pending' | 'accepted' | 'rejected',
  created_at: timestamp
}
```

**Simplified MVP Approach:**
- For MVP, can simplify to one-way following (no requests)
- Or implement basic friend requests with notifications

---

## 3. Technical Architecture

### Frontend Architecture
- **Framework:** React (web) / React Native (mobile - future)
- **Styling:** Tailwind CSS with custom color palette
- **State Management:** React Context API (Auth) + Local state
- **Routing:** React Router (web)
- **HTTP Client:** Fetch API or Axios for Setlist.fm API

### Backend Architecture
- **BaaS:** Firebase
  - **Authentication:** Firebase Auth (Google provider)
  - **Database:** Cloud Firestore
  - **Storage:** (Future) Firebase Storage for user avatars
  - **Hosting:** Vercel (frontend)

### API Integration
- **Setlist.fm API:**
  - Base URL: `https://api.setlist.fm/rest/1.0/`
  - Authentication: API key required
  - Rate limits: Check API documentation
  - CORS: May need proxy for client-side calls

---

## 4. Database Schema (Firestore)

### Collections

#### `users`
```javascript
{
  id: string (document ID = Firebase Auth UID),
  email: string,
  display_name: string,
  created_at: timestamp,
  photo_url: string (from Google auth),
  bio: string (optional, future)
}
```

#### `concerts`
```javascript
{
  id: string (auto-generated),
  setlistfm_id: string,
  user_id: string,
  event_date: timestamp,
  rating: number (1-5),
  review: string,
  created_at: timestamp,
  updated_at: timestamp,
  // Cached concert data
  artist_name: string,
  artist_mbid: string,
  venue_name: string,
  venue_city: string,
  venue_country: string,
  tour_name: string (optional),
  setlist: array (optional, future)
}
```

#### `friends` (Feature E)
```javascript
{
  id: string (auto-generated),
  user_id: string,
  friend_id: string,
  status: 'pending' | 'accepted',
  created_at: timestamp,
  updated_at: timestamp
}
```

### Firestore Indexes Needed
- `concerts`: Index on `user_id` + `event_date` (descending)
- `friends`: Index on `user_id` + `status`
- `friends`: Index on `friend_id` + `status`

---

## 5. UI/UX Implementation

### Color Palette (Tailwind Config)
```javascript
colors: {
  'stage-black': '#0D0C1D',
  'electric-violet': '#C934E3',
  'laser-green': '#37FF8C',
  'setlist-white': '#EDEDED',
  'backstage-gray': '#7A788E',
}
```

### Typography
- **Primary/Body:** Inter (default)
- **Headers:** Rajdhani or Electrolize (Google Fonts)

### Component Design Principles
- Dark theme with `stage-black` background
- `electric-violet` for primary actions, active states
- `laser-green` for success states, positive feedback
- `setlist-white` for primary text
- `backstage-gray` for secondary text

---

## 6. Implementation Phases

### Phase 1: Foundation (Week 1)
- [ ] Project setup (React, Tailwind, Firebase)
- [ ] Firebase project creation and configuration
- [ ] Tailwind config with custom colors
- [ ] Basic routing setup
- [ ] Landing page

### Phase 2: Authentication (Week 1-2)
- [ ] Firebase Auth setup
- [ ] Google Sign-In implementation
- [ ] Auth context provider
- [ ] Protected routes
- [ ] User profile creation on sign-in

### Phase 3: Dashboard & Search (Week 2)
- [ ] Setlist.fm API integration
- [ ] API key setup and environment variables
- [ ] Dashboard page layout
- [ ] Search functionality
- [ ] Concert card component
- [ ] Concert detail page

### Phase 4: Logging Concerts (Week 2-3)
- [ ] Log concert form
- [ ] Star rating component
- [ ] Review text input
- [ ] Firestore integration for saving concerts
- [ ] Success feedback

### Phase 5: Profile & View Logged Concerts (Week 3)
- [ ] Profile page
- [ ] Fetch user's logged concerts
- [ ] Display logged concerts chronologically
- [ ] Concert detail view from profile

### Phase 6: Friend System (Week 3-4)
- [ ] User search functionality
- [ ] Friend request system (or simplified following)
- [ ] Friends list
- [ ] View friends' concerts (optional for MVP)

### Phase 7: Polish & Deploy (Week 4)
- [ ] Error handling
- [ ] Loading states
- [ ] Responsive design (mobile-first)
- [ ] Testing
- [ ] Deploy to Vercel

---

## 7. Dependencies

### Core Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "firebase": "^10.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.21"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.0"
  }
}
```

### Optional/Recommended
- `react-icons` - Icon library
- `date-fns` - Date formatting
- `axios` - HTTP client (if not using fetch)

---

## 8. Environment Variables

Create `.env.local`:
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_SETLIST_FM_API_KEY=
```

---

## 9. Key Technical Decisions

### 1. Setlist.fm API Caching
- **Decision:** Cache concert data in Firestore when user logs a concert
- **Reason:** Reduces API calls, faster loading, offline capability

### 2. Friend System Complexity
- **Decision:** Start with simplified following system for MVP
- **Reason:** Faster to implement, can add requests later

### 3. Mobile vs Web
- **Decision:** Start with web (React), plan React Native later
- **Reason:** Faster MVP, easier testing, can reuse logic

### 4. State Management
- **Decision:** React Context for auth, local state for everything else
- **Reason:** Simple, no need for Redux for MVP

---

## 10. API Integration Details

### Setlist.fm API

**Base URL:** `https://api.setlist.fm/rest/1.0/`

**Key Endpoints:**
1. **Search Setlists:**
   - `GET /search/setlists?artistName={name}&p={page}`
   - Returns list of setlists matching criteria

2. **Search Artists:**
   - `GET /search/artists?artistName={name}&p={page}`
   - Returns list of artists

3. **Get Setlist:**
   - `GET /setlist/{setlistId}`
   - Returns detailed setlist information

4. **Get Artist Setlists:**
   - `GET /artist/{mbid}/setlists?p={page}`
   - Returns setlists for specific artist

**Authentication:**
- API key in header: `x-api-key: {YOUR_API_KEY}`
- Register at: https://www.setlist.fm/settings/api

**Rate Limits:**
- Check API documentation for current limits
- Implement rate limiting/caching as needed

---

## 11. Testing Strategy (MVP)

### Manual Testing Checklist
- [ ] Google sign-in works
- [ ] Dashboard loads popular concerts
- [ ] Search returns results
- [ ] Can navigate to concert detail
- [ ] Can log a concert with rating and review
- [ ] Logged concerts appear in profile
- [ ] Profile shows concerts chronologically
- [ ] Can search for users
- [ ] Can add/view friends

### Future Testing
- Unit tests for utility functions
- Integration tests for API calls
- E2E tests for critical user flows

---

## 12. Deployment Checklist

### Pre-Deployment
- [ ] Environment variables configured in Vercel
- [ ] Firebase security rules set up
- [ ] API keys secured
- [ ] CORS configured (if needed for Setlist.fm API)
- [ ] Error boundaries implemented
- [ ] Loading states for all async operations

### Firebase Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Concerts: users can read all, write only their own
    match /concerts/{concertId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.user_id == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.user_id == request.auth.uid;
    }
    
    // Friends: users can read/write their own friend relationships
    match /friends/{friendId} {
      allow read: if request.auth != null && (resource.data.user_id == request.auth.uid || resource.data.friend_id == request.auth.uid);
      allow create: if request.auth != null && request.resource.data.user_id == request.auth.uid;
      allow update: if request.auth != null && (resource.data.user_id == request.auth.uid || resource.data.friend_id == request.auth.uid);
    }
  }
}
```

---

## 13. Future Enhancements (Post-MVP)

- [ ] Setlist details (songs played, encore, etc.)
- [ ] Photo uploads for concerts
- [ ] Concert recommendations based on logged concerts
- [ ] Social feed of friends' concert logs
- [ ] Venue information (capacity, parking, etc.)
- [ ] Tour tracking
- [ ] Statistics (concerts per year, favorite artists, etc.)
- [ ] Mobile app (React Native)
- [ ] Push notifications for upcoming concerts
- [ ] Integration with ticket vendors

---

## 14. Risk Mitigation

### Potential Issues & Solutions

1. **Setlist.fm API Rate Limits**
   - Solution: Implement caching, batch requests, use Firestore cache

2. **CORS Issues with Setlist.fm API**
   - Solution: Use Vercel serverless functions as proxy if needed

3. **Firebase Costs**
   - Solution: Monitor usage, implement pagination, optimize queries

4. **User Adoption**
   - Solution: Focus on core value prop, make logging super easy

---

## 15. Success Metrics (Post-Launch)

- Number of users signed up
- Number of concerts logged
- Average concerts per user
- User retention (7-day, 30-day)
- Friend connections made
- Search queries per user

---

## Next Steps

1. **Set up project structure** - Initialize React app with Vite
2. **Configure Firebase** - Create project, enable Google auth
3. **Set up Tailwind** - Configure with custom colors
4. **Get Setlist.fm API key** - Register and obtain API key
5. **Build landing page** - First visual milestone
6. **Implement authentication** - Critical path feature
7. **Build dashboard** - Core user experience
8. **Iterate and test** - Continuous improvement

---

**Document Version:** 1.0  
**Last Updated:** [Current Date]  
**Status:** Ready for Implementation

