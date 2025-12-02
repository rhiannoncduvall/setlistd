# Setlistd MVP - Implementation Checklist

Use this checklist to track your progress as you build the MVP.

## Phase 1: Project Setup ✅

- [ ] Initialize React project (Vite recommended)
- [ ] Install and configure Tailwind CSS
- [ ] Set up custom color palette in `tailwind.config.js`
- [ ] Configure Google Fonts (Inter, Rajdhani/Electrolize)
- [ ] Set up React Router
- [ ] Create basic folder structure
- [ ] Set up environment variables file (`.env.local`)

## Phase 2: Firebase Setup ✅

- [ ] Create Firebase project
- [ ] Enable Google Authentication
- [ ] Create Firestore database
- [ ] Set up Firebase config file
- [ ] Configure Firestore security rules
- [ ] Test Firebase connection

## Phase 3: Authentication ✅

- [ ] Create `AuthContext.jsx`
- [ ] Implement Google Sign-In button
- [ ] Create `ProtectedRoute.jsx` component
- [ ] Set up user profile creation on first sign-in
- [ ] Test sign-in flow
- [ ] Test sign-out flow
- [ ] Handle auth state persistence

## Phase 4: Landing Page ✅

- [ ] Design landing page layout
- [ ] Add "Get Started" button
- [ ] Implement responsive design
- [ ] Add branding/logo
- [ ] Test navigation to sign-in

## Phase 5: Dashboard ✅

- [ ] Create `Dashboard.jsx` page
- [ ] Set up Setlist.fm API service
- [ ] Implement API key configuration
- [ ] Create `SearchBar.jsx` component
- [ ] Fetch and display popular tours
- [ ] Implement search functionality
- [ ] Create `ConcertCard.jsx` component
- [ ] Handle loading states
- [ ] Handle error states
- [ ] Test search with various queries

## Phase 6: Concert Detail Page ✅

- [ ] Create `ConcertDetail.jsx` page
- [ ] Fetch concert details from Setlist.fm API
- [ ] Display concert information
- [ ] Add "Log This Concert" button
- [ ] Style with concert theme colors
- [ ] Handle missing data gracefully

## Phase 7: Log Concert Feature ✅

- [ ] Create `LogConcert.jsx` page/form
- [ ] Create `StarRating.jsx` component (5 stars)
- [ ] Create `ReviewForm.jsx` component
- [ ] Set up Firestore `concerts` collection
- [ ] Implement save to Firestore
- [ ] Add success feedback (laser-green)
- [ ] Validate form inputs
- [ ] Handle errors
- [ ] Test saving concerts

## Phase 8: Profile Page ✅

- [ ] Create `Profile.jsx` page
- [ ] Fetch user's logged concerts from Firestore
- [ ] Create `LoggedConcertCard.jsx` component
- [ ] Display concerts chronologically (newest first)
- [ ] Show rating and review
- [ ] Link to concert detail page
- [ ] Handle empty state (no concerts logged)
- [ ] Add user info display

## Phase 9: Friend System ✅

- [ ] Create `Friends.jsx` page
- [ ] Create `UserSearch.jsx` component
- [ ] Implement user search functionality
- [ ] Set up Firestore `friends` collection
- [ ] Create friend request/follow functionality
- [ ] Create `FriendsList.jsx` component
- [ ] Display friends list
- [ ] (Optional) Display friends' concerts

## Phase 10: Styling & Polish ✅

- [ ] Apply color palette consistently
- [ ] Ensure dark theme throughout
- [ ] Add hover states and transitions
- [ ] Implement responsive design (mobile-first)
- [ ] Add loading spinners/skeletons
- [ ] Add error messages
- [ ] Test on mobile devices
- [ ] Test on desktop
- [ ] Fix any UI inconsistencies

## Phase 11: Error Handling ✅

- [ ] Add error boundaries
- [ ] Handle API errors gracefully
- [ ] Handle Firebase errors
- [ ] Add user-friendly error messages
- [ ] Log errors for debugging
- [ ] Test error scenarios

## Phase 12: Performance & Optimization ✅

- [ ] Implement pagination for concert lists
- [ ] Add loading states for all async operations
- [ ] Optimize Firestore queries
- [ ] Cache Setlist.fm API responses where possible
- [ ] Optimize images (if any)
- [ ] Test performance on slow connections

## Phase 13: Testing ✅

- [ ] Test complete user flow (sign-in → search → log → view)
- [ ] Test on different browsers
- [ ] Test on mobile devices
- [ ] Test error scenarios
- [ ] Test edge cases (empty states, long text, etc.)
- [ ] Get feedback from potential users

## Phase 14: Deployment ✅

- [ ] Set up Vercel project
- [ ] Configure environment variables in Vercel
- [ ] Set up Firebase hosting (if needed)
- [ ] Deploy to Vercel
- [ ] Test deployed version
- [ ] Set up custom domain (optional)
- [ ] Configure Firebase security rules for production
- [ ] Monitor for errors

## Phase 15: Post-Launch ✅

- [ ] Monitor analytics
- [ ] Collect user feedback
- [ ] Fix critical bugs
- [ ] Plan next features
- [ ] Document known issues

---

## Quick Reference

### Key Files to Create
- `src/services/firebase.js` - Firebase configuration
- `src/services/auth.js` - Authentication service
- `src/services/setlistAPI.js` - Setlist.fm API wrapper
- `src/context/AuthContext.jsx` - Auth context provider
- `src/utils/constants.js` - Color palette and constants

### Key Environment Variables
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_SETLIST_FM_API_KEY`

### Important URLs
- Firebase Console: https://console.firebase.google.com
- Setlist.fm API: https://api.setlist.fm/docs
- Vercel Dashboard: https://vercel.com/dashboard

---

**Tip:** Check off items as you complete them. This helps track progress and identify blockers early.

