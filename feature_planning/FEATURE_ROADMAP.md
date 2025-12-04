# Setlistd Feature Roadmap

**Last Updated:** December 4, 2025  
**Status:** Planning  
**MVP Status:** ✅ Complete

---

## Overview

This document outlines the feature roadmap for Setlistd following the successful completion of the MVP. Features are prioritized by impact, complexity, and dependencies.

---

## 🥇 Tier 1: High-Impact, Medium Effort (Next 1-2 months)

These features should be built first as they provide immediate value and enable future features.

| Feature | Description | Complexity | Why Prioritize |
|---------|-------------|------------|----------------|
| **Profile Customization** | Custom username, avatar upload, location (city/country) | Low-Medium | Foundation for social & location-based features |
| **Social Feed** | Friends' recent concert logs | Medium | Increases retention and daily engagement |
| **Concert Stats Dashboard** | Personal stats on Profile page | Low-Medium | Quick win, users love data |

### Recommended Build Order

1. **Profile Customization** (1-2 weeks) - Foundation for other features
2. **Concert Stats Dashboard** (1 week) - Quick win using existing data
3. **Social Feed** (1-2 weeks) - Leverages improved profiles

---

## 🥈 Tier 2: Medium-Impact, Medium Effort (2-4 months)

Features that add significant value but require more development effort or external integrations.

| Feature | Description | Complexity | Why Prioritize |
|---------|-------------|------------|----------------|
| **Upcoming Concerts Discovery** | Browse/search upcoming shows by artist, venue, or location | Medium | Core to app vision, requires user location from Tier 1 |
| **Setlist Details** | Songs played, encore, special guests | Medium | Core value-add for music fans |
| **Concert Wishlist** | Track upcoming concerts user wants to attend | Medium | Mentioned in original PRD vision |
| **Venue Profiles** | Venue info, capacity, map, past shows | Medium | Enhances concert discovery |

### Dependencies

- **Upcoming Concerts Discovery** depends on **Profile Customization** (user location)
- **Concert Wishlist** pairs well with **Upcoming Concerts Discovery**

---

## 🥉 Tier 3: Nice-to-Have (4-6 months)

Advanced features that require significant development effort or external services.

| Feature | Description | Complexity | Why Prioritize |
|---------|-------------|------------|----------------|
| **Yearly Recap** | Animated year-in-review experience (Spotify Wrapped style) | Medium | High engagement, shareable, detailed specs exist |
| **Ticket Integration** | Deep links to purchase tickets via Ticketmaster, SeatGeek, etc. | Medium-High | Monetization potential (affiliate), high user value |
| **Photo Uploads** | Attach photos to concert logs | Medium-High | Firebase Storage needed |
| **Tour Tracking** | Follow tours, get notifications for new dates | High | Complex but valuable for superfans |
| **Concert Recommendations** | AI-based suggestions based on logged concerts | High | Requires ML/algorithm work |
| **Concert Alerts** | Notifications when favorite artists announce shows nearby | High | Retention driver, requires push notifications |

### Monetization Opportunity 💰

Ticket Integration opens up affiliate revenue:
- Ticketmaster Affiliate Program: ~3-5% commission
- SeatGeek Partner Program: Similar rates
- Could offset hosting/API costs

---

## 🏅 Tier 4: Future Vision (6+ months)

Long-term features for the full product vision.

| Feature | Description | Notes |
|---------|-------------|-------|
| **Mobile App** | React Native iOS/Android app | Can reuse much of the web logic |
| **Push Notifications** | Concert alerts, friend activity | Requires mobile app or web push |
| **Artist Profiles** | Follow artists, see all their shows | Extends Setlist.fm integration |
| **Social Concert Plans** | "Who's going?" for upcoming shows | Community feature |

---

## Feature Details

### 👤 Profile Customization

**Priority:** Tier 1 (Build First)  
**Complexity:** Low-Medium  
**Timeline:** 1-2 weeks

#### Components to Build/Update

| Component | Type | Description |
|-----------|------|-------------|
| `ProfileSettings.jsx` | New Page | Dedicated settings page for profile editing |
| `AvatarUpload.jsx` | New Component | Image upload with preview and crop |
| `LocationPicker.jsx` | New Component | City/country selection (autocomplete) |
| `Profile.jsx` | Update | Display custom avatar, username, location |
| `UserAvatar.jsx` | Update | Support custom uploaded avatars |
| `FriendsList.jsx` | Update | Show friend locations |

#### Database Schema Updates

```javascript
// Updated users collection
{
  id: string,
  email: string,
  display_name: string,        // Now editable (custom username)
  photo_url: string,           // Now supports custom uploads
  custom_avatar: boolean,      // Flag for custom vs Google avatar
  location: {                  // NEW
    city: string,
    country: string,
    country_code: string,      // For API queries (e.g., "US", "UK")
  },
  created_at: timestamp,
  updated_at: timestamp,       // NEW
}
```

#### Technical Considerations

1. **Avatar Upload Options:**
   - Firebase Storage for custom image uploads
   - OR: Integrate with avatar service (Gravatar, DiceBear)
   - Keep Google photo as fallback

2. **Location Selection:**
   - City autocomplete (Google Places API or GeoNames)
   - Country dropdown with ISO codes
   - Optional: Browser geolocation for auto-detection

3. **Username Validation:**
   - Unique username check
   - Character limits and allowed characters
   - Profanity filter (optional)

---

### 📊 Yearly Recap

**Priority:** Tier 3 (Nice-to-Have)  
**Complexity:** Medium  
**Timeline:** 2-3 weeks  
**Detailed Specs:** See `feature_planning/yearly_recap/`

#### Summary

A personalized, animated end-of-year summary featuring:
- 12 story cards with concert statistics
- Total concerts, top artist, favorite venue, monthly activity
- Rating distribution, best concert, concert calendar
- Navigation via buttons, keyboard, swipe, scroll
- Share functionality for social media

#### Existing Documentation

- `yearly_recap/sonnet/YEARLY_RECAP_FEATURE.md` - Main feature spec
- `yearly_recap/sonnet/RECAP_VISUAL_MOCKUPS.md` - Visual designs
- `yearly_recap/sonnet/RECAP_TECHNICAL_GUIDE.md` - Implementation guide
- `yearly_recap/sonnet/recap-mockup.html` - Interactive prototype

---

### 🎟️ Upcoming Concerts & Tickets

**Priority:** Tier 2-3  
**Complexity:** Medium-High  
**Timeline:** 3-4 weeks

#### Components

1. **Upcoming Concerts Page** (`/upcoming`)
   - Search by artist, city, date range
   - Filter by genre, venue, price range
   - Display concert cards with date, venue, ticket availability

2. **Artist Upcoming Shows**
   - "See More Shows by This Artist" section
   - List of upcoming tour dates

3. **Ticket Links**
   - Integration with ticket APIs
   - "Buy Tickets" button with affiliate links
   - Price range display

4. **Wishlist Integration**
   - "Want to Go" button on upcoming concerts
   - Calendar sync option
   - Reminders before show date

#### Potential APIs

| API | Pros | Cons |
|-----|------|------|
| **Ticketmaster Discovery API** | Huge inventory, official source | Rate limits, requires approval |
| **SeatGeek API** | Easy to use, good docs | Smaller inventory |
| **Bandsintown API** | Artist-focused, free tier | Less ticket inventory |
| **Songkick API** | Concert-focused | Limited availability |

#### Technical Challenges

1. **API Rate Limits** - May need caching/proxy
2. **Data Freshness** - Concerts change frequently
3. **Affiliate Tracking** - Proper link handling for monetization
4. **Geographic Complexity** - Requires user location data

---

## 🔗 Feature Dependencies

```
┌─────────────────────────┐
│  Profile Customization  │ ◄── Tier 1 (Build First)
│  (username, avatar,     │
│   location)             │
└───────────┬─────────────┘
            │
            │ enables
            ▼
┌─────────────────────────┐     ┌─────────────────────┐
│  Upcoming Concerts      │     │    Social Feed      │
│  (shows in YOUR area)   │     │  (richer profiles)  │
└───────────┬─────────────┘     └─────────────────────┘
            │
            │ enables
            ▼
┌─────────────────────────┐     ┌─────────────────────┐
│   Ticket Integration    │     │   Concert Alerts    │
│  (buy tickets)          │     │  (local show notifs)│
└─────────────────────────┘     └─────────────────────┘
```

---

## Success Metrics

### Engagement Metrics
- Daily/Monthly Active Users (DAU/MAU)
- Concerts logged per user per month
- Time spent in app
- Feature adoption rate

### Social Metrics
- Friend connections per user
- Social shares (especially Yearly Recap)
- Profile completion rate

### Business Metrics (Future)
- Ticket affiliate click-through rate
- Conversion rate on ticket purchases
- Revenue from affiliate commissions

---

## Technical Considerations

### APIs Currently Used
- **Setlist.fm API** - Concert and setlist data
- **Firebase Auth** - Google authentication
- **Cloud Firestore** - User data, concerts, friends

### APIs Needed for Future Features
- **Firebase Storage** - Avatar uploads, photo uploads
- **Ticketmaster/SeatGeek API** - Upcoming concerts & tickets
- **Google Places API** (or alternative) - Location autocomplete
- **Web Push API** - Browser notifications (optional)

### Infrastructure Needs
- Vercel serverless functions for API proxying
- Firebase Storage bucket for user uploads
- Potential caching layer for external API responses

---

## Next Steps

1. ✅ Roadmap documented
2. ⬜ Choose first feature to implement
3. ⬜ Create detailed implementation plan
4. ⬜ Get plan approval
5. ⬜ Begin development

---

**Document Version:** 1.1  
**Created:** December 4, 2025  
**Last Modified:** December 4, 2025  
**Author:** AI Project Manager

### Changelog
- v1.1: Moved Yearly Recap from Tier 1 to Tier 3
- v1.0: Initial roadmap created

