# Yearly Recap Feature - Specification

**Feature Name:** Yearly Recap (Year in Review)  
**Date:** December 3, 2025  
**Status:** Planning

---

## 1. Overview & Vision

**One-Liner:** A personalized, visually engaging end-of-year summary of a user's concert experiences, inspired by Spotify Wrapped and Letterboxd Year in Review.

**The Vibe:** Dark, theatrical, with vibrant neon accents. Story-driven cards that create a shareable journey through the user's year in live music. Feels like flipping through an animated concert photo album with stats and highlights.

**Goal:** Celebrate users' concert-going experiences, increase engagement, and encourage social sharing. Users can view their current year or browse past years.

---

## 2. Target Audience

- Existing Setlistd users who have logged at least one concert
- Music lovers who attend multiple concerts per year
- Users who enjoy reviewing their memories and sharing accomplishments
- Social users who want shareable content about their music experiences

---

## 3. Core Features & Statistics

### 3.1 Key Statistics to Display

1. **Total Concerts Attended** - Count of all logged concerts
2. **Total Artists Seen** - Unique artists (with breakdown of new vs. returning)
3. **Top Artist** - Most-seen artist with concert count
4. **Favorite Venue** - Most-visited venue
5. **Top City** - City where user attended most concerts
6. **Top Country** - Country of most concerts (if applicable)
7. **Total Hours of Music** - Estimated based on average concert duration
8. **Best Month** - Month with most concerts attended
9. **Highest Rated Concert** - Concert with top rating (5 stars)
10. **Average Rating** - Mean rating across all logged concerts
11. **First Concert of the Year** - Date and artist
12. **Last Concert of the Year** - Date and artist
13. **Concert Streak** - Longest period of consecutive concert-going
14. **Distance Traveled** - Total cities/countries visited for concerts

### 3.2 Visual Elements

- **Timeline View** - Visual calendar showing concert dates throughout the year
- **Genre Cloud** - If genre data available from Setlist.fm
- **Photo Grid** - Highlights of concerts (if users upload photos in future)
- **Star Rating Distribution** - Bar chart showing rating breakdown
- **Monthly Activity Chart** - Bar graph of concerts per month

---

## 4. User Flow

### Primary Flow
1. User navigates to Profile or Dashboard
2. User sees a prominent "View Your 2025 Recap" button/card (appears in December/January)
3. User clicks and enters Recap experience
4. User scrolls/swipes through animated stat cards (10-15 cards total)
5. Each card displays with a fade-in animation
6. At the end, user sees "Share Your Recap" options
7. User can download image cards or share to social media
8. User can navigate to previous years' recaps if available

### Navigation Options
- **Access Points:**
  - Prominent banner on Dashboard (seasonal, Dec-Jan)
  - Menu item in NavBar: "Year in Review"
  - Button on Profile page: "View Yearly Recaps"
- **Year Selection:**
  - Dropdown or tabs to select different years (2024, 2025, etc.)
  - Only shows years where user has logged concerts

---

## 5. Technical Implementation

### 5.1 New Service Functions

**File:** `src/services/recapService.js`

```javascript
// Functions to calculate recap statistics
export const getYearlyRecapData = async (userId, year)
export const getAllAvailableYears = async (userId)
export const generateShareableImages = async (recapData)
```

### 5.2 New Components

1. **YearlyRecap.jsx** - Main recap page/container
2. **RecapCard.jsx** - Individual stat card component
3. **RecapNavigation.jsx** - Year selector and navigation
4. **RecapShareButton.jsx** - Social sharing functionality
5. **RecapTimeline.jsx** - Visual timeline of concerts
6. **RecapStats.jsx** - Statistics dashboard

### 5.3 New Routes

```javascript
// Add to routing
{
  path: '/recap/:year?',
  element: <ProtectedRoute><YearlyRecap /></ProtectedRoute>
}
```

### 5.4 Data Structure (No New Collections)

Uses existing `concerts` collection with queries:
- Filter by `user_id` and `event_date` year
- Aggregate and calculate stats on frontend
- Cache results in React state or sessionStorage

### 5.5 Firestore Queries

```javascript
// Get concerts for a specific year
const startDate = new Date(year, 0, 1)
const endDate = new Date(year, 11, 31)

query(
  collection(db, 'concerts'),
  where('user_id', '==', userId),
  where('event_date', '>=', startDate),
  where('event_date', '<=', endDate),
  orderBy('event_date', 'asc')
)
```

---

## 6. UI/UX Design

### 6.1 Color Palette (Existing)

- **Background** - Stage Black `#0D0C1D`
- **Primary Accent** - Electric Violet `#C934E3`
- **Secondary Accent** - Laser Green `#37FF8C`
- **Text** - Setlist White `#EDEDED`
- **Subtext** - Backstage Gray `#7A788E`

### 6.2 Layout Structure

**Full-screen Card Experience:**
- Each stat is a full-screen or large card
- Vertical scroll or horizontal swipe navigation
- Progress indicator at top (e.g., "3 of 12")
- Background gradients with neon accents
- Smooth transitions between cards

**Alternative: Dashboard Style:**
- Grid layout showing all stats at once
- Cards can be expanded for details
- Better for quick overview and comparison

### 6.3 Animations

- **Card Entry:** Fade in + slight scale up
- **Numbers:** Count-up animation for statistics
- **Progress Bar:** Animated fill
- **Star Ratings:** Sequential star pop-in
- **Timeline:** Animate dots appearing in sequence

---

## 7. Mockups

### Mockup 1: Dashboard Entry Point

```
┌─────────────────────────────────────────────────────────┐
│  Dashboard                                              │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  🎉  YOUR 2025 YEAR IN MUSIC  🎉                   │ │
│  │                                                     │ │
│  │  You attended 24 concerts this year!               │ │
│  │  Ready to see your highlights?                     │ │
│  │                                                     │ │
│  │  [View Your Recap →]                               │ │
│  │                                                     │ │
│  │  Background: Gradient Electric Violet → Laser Green│ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Recent Concerts                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                │
└─────────────────────────────────────────────────────────┘
```

### Mockup 2: Recap Landing/Intro Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 1/12]                     │
│                                                          │
│                                                          │
│                     🎸  2025  🎸                         │
│                                                          │
│              YOUR YEAR IN LIVE MUSIC                     │
│                                                          │
│                                                          │
│                  [Scroll to Begin ↓]                     │
│                                                          │
│                                                          │
│  Background: Dark with animated stars/concert lights    │
│  Color: Electric Violet glow on text                    │
└─────────────────────────────────────────────────────────┘
```

### Mockup 3: Total Concerts Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 2/12]                     │
│                                                          │
│                                                          │
│                  You attended                            │
│                                                          │
│                      24                                  │
│                                                          │
│               concerts in 2025                           │
│                                                          │
│                                                          │
│  That's 24 unforgettable nights of live music! 🎵       │
│                                                          │
│  Background: Dark with subtle laser green accents       │
│  Number: Large, animated count-up, Electric Violet      │
└─────────────────────────────────────────────────────────┘
```

### Mockup 4: Top Artist Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 3/12]                     │
│                                                          │
│              YOUR TOP ARTIST OF 2025                     │
│                                                          │
│                   Taylor Swift                           │
│                                                          │
│                 [Artist Photo/Icon]                      │
│                                                          │
│              You saw them 3 times!                       │
│                                                          │
│         📅 Mar 15  |  Jun 22  |  Nov 8                   │
│                                                          │
│  Background: Gradient with artist's dominant color      │
│  Text: Laser Green highlights                           │
└─────────────────────────────────────────────────────────┘
```

### Mockup 5: Unique Artists Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 4/12]                     │
│                                                          │
│           YOU EXPERIENCED THE MAGIC OF                   │
│                                                          │
│                      18                                  │
│                                                          │
│                unique artists                            │
│                                                          │
│     ┌─────────────────────────────────────┐             │
│     │  🆕  12 New Artists                 │             │
│     │  🔁  6 Artists You Saw Again       │             │
│     └─────────────────────────────────────┘             │
│                                                          │
│  Background: Dark with Electric Violet gradient         │
└─────────────────────────────────────────────────────────┘
```

### Mockup 6: Favorite Venue Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 5/12]                     │
│                                                          │
│             YOUR GO-TO VENUE THIS YEAR                   │
│                                                          │
│               Madison Square Garden                      │
│                New York City, USA                        │
│                                                          │
│                  [Venue Icon]                            │
│                                                          │
│              You visited 4 times                         │
│                                                          │
│     Clearly you know where the good shows are! 🎭       │
│                                                          │
│  Background: Dark with Laser Green accents              │
└─────────────────────────────────────────────────────────┘
```

### Mockup 7: Monthly Activity Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 6/12]                     │
│                                                          │
│            YOUR BUSIEST MONTH WAS                        │
│                                                          │
│                    JULY                                  │
│                                                          │
│        [Bar Chart - All 12 months]                       │
│        J F M A M J J A S O N D                           │
│        ▂ ▃ ▂ ▅ ▃ ▄ █ ▆ ▅ ▃ ▄ ▂                           │
│                                                          │
│         You attended 5 concerts! 🎊                      │
│                                                          │
│  Chart: Laser Green bars, Electric Violet highlight     │
└─────────────────────────────────────────────────────────┘
```

### Mockup 8: Rating Distribution Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 7/12]                     │
│                                                          │
│                 YOUR RATINGS RECAP                       │
│                                                          │
│                                                          │
│     ⭐⭐⭐⭐⭐  ████████████████  12 shows                 │
│                                                          │
│     ⭐⭐⭐⭐    ████████          8 shows                  │
│                                                          │
│     ⭐⭐⭐      ████              3 shows                  │
│                                                          │
│     ⭐⭐        ▓                1 show                   │
│                                                          │
│         Average: 4.3 ⭐  |  That's impressive!          │
│                                                          │
│  Bars: Laser Green fill, Electric Violet outline       │
└─────────────────────────────────────────────────────────┘
```

### Mockup 9: Best Concert Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 8/12]                     │
│                                                          │
│         🏆  YOUR TOP-RATED SHOW OF 2025  🏆             │
│                                                          │
│                   Radiohead                              │
│              Glastonbury Festival                        │
│                 June 22, 2025                            │
│                                                          │
│                ⭐⭐⭐⭐⭐  5.0                              │
│                                                          │
│     "Absolutely mind-blowing! Best concert               │
│      of my entire life..."                              │
│                                                          │
│  Background: Gold/Electric Violet gradient              │
│  Trophy icon animated with sparkle                      │
└─────────────────────────────────────────────────────────┘
```

### Mockup 10: First & Last Concert Card

```
┌─────────────────────────────────────────────────────────┐
│                     [Progress: 9/12]                     │
│                                                          │
│            YOUR CONCERT JOURNEY                          │
│                                                          │
│     🎬  FIRST SHOW OF 2025                               │
│     The Strokes                                          │
│     January 12, 2025                                     │
│                                                          │
│              • • • • • • • • •                           │
│                                                          │
│     🎆  LAST SHOW OF 2025                                │
│     Billie Eilish                                        │
│     December 28, 2025                                    │
│                                                          │
│     What a year of music! 🎉                             │
│                                                          │
│  Background: Timeline gradient top to bottom            │
└─────────────────────────────────────────────────────────┘
```

### Mockup 11: Timeline Visual Card

```
┌─────────────────────────────────────────────────────────┐
│                    [Progress: 10/12]                     │
│                                                          │
│           YOUR 2025 CONCERT CALENDAR                     │
│                                                          │
│    Jan  Feb  Mar  Apr  May  Jun                          │
│     •    ••   •    ••   •    •••                         │
│                                                          │
│    Jul  Aug  Sep  Oct  Nov  Dec                          │
│    •••••  ••   ••   •    ••   ••                         │
│                                                          │
│         Longest streak: 3 weeks in a row! 🔥            │
│                                                          │
│  Each dot: Laser Green concert marker                   │
│  Streak highlighted with Electric Violet glow           │
└─────────────────────────────────────────────────────────┘
```

### Mockup 12: Cities & Travel Card

```
┌─────────────────────────────────────────────────────────┐
│                    [Progress: 11/12]                     │
│                                                          │
│            YOU TRAVELED FAR FOR MUSIC                    │
│                                                          │
│         Concerts across 8 cities                         │
│         In 2 countries                                   │
│                                                          │
│     🏙️  TOP CITIES:                                      │
│     1. New York City - 8 shows                           │
│     2. Los Angeles - 6 shows                             │
│     3. Chicago - 4 shows                                 │
│                                                          │
│     Adventure level: World Traveler! 🌍                 │
│                                                          │
│  Background: Map-like subtle pattern                    │
└─────────────────────────────────────────────────────────┘
```

### Mockup 13: Finale/Share Card

```
┌─────────────────────────────────────────────────────────┐
│                    [Progress: 12/12]                     │
│                                                          │
│               THAT'S A WRAP! 🎉                          │
│                                                          │
│         24 concerts  •  18 artists                       │
│         8 cities  •  4.3★ average                        │
│                                                          │
│         Here's to even more live                         │
│         music in 2026! 🎸                                │
│                                                          │
│     ┌─────────────────────────────────┐                 │
│     │  📤  Share Your Recap           │                 │
│     └─────────────────────────────────┘                 │
│                                                          │
│     ┌─────────────────────────────────┐                 │
│     │  📅  View Previous Years        │                 │
│     └─────────────────────────────────┘                 │
│                                                          │
│  Background: Confetti animation, gradient bg            │
└─────────────────────────────────────────────────────────┘
```

### Mockup 14: Year Selection Screen

```
┌─────────────────────────────────────────────────────────┐
│                  YEARLY RECAPS                           │
│                                                          │
│        Select a year to view your recap                 │
│                                                          │
│     ┌─────────────────────────────────┐                 │
│     │         🎵  2025                │                 │
│     │      24 concerts logged         │                 │
│     │      [View Recap →]             │                 │
│     └─────────────────────────────────┘                 │
│                                                          │
│     ┌─────────────────────────────────┐                 │
│     │         🎸  2024                │                 │
│     │      18 concerts logged         │                 │
│     │      [View Recap →]             │                 │
│     └─────────────────────────────────┘                 │
│                                                          │
│     ┌─────────────────────────────────┐                 │
│     │         🎤  2023                │                 │
│     │      12 concerts logged         │                 │
│     │      [View Recap →]             │                 │
│     └─────────────────────────────────┘                 │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 8. Mobile Responsiveness

### Mobile View Adjustments
- Full-screen cards optimized for portrait mode
- Swipe gestures for navigation (left/right)
- Vertical scroll as alternative
- Tap progress dots to jump to specific cards
- Simplified animations for performance
- Share button sticky at bottom

### Tablet View
- Slightly larger cards
- Grid view option for stats overview
- Side-by-side comparison of years

---

## 9. Sharing Functionality

### Share Options
1. **Download as Images**
   - Generate individual card images
   - Create a collage of highlights
   - Format: PNG with app branding

2. **Social Media Sharing**
   - Pre-formatted text: "I attended X concerts in 2025! Check out my #Setlistd year in review"
   - Deep links back to Setlistd
   - Platforms: Twitter/X, Instagram Stories, Facebook

3. **Copy Link**
   - Shareable URL to public recap (if user enables)
   - Option: `/recap/[username]/[year]`

---

## 10. Edge Cases & Considerations

### Minimum Data Requirements
- **At least 1 concert:** Show simple version with encouraging message
- **0 concerts:** Redirect to dashboard with CTA to log first concert

### Data Quality Issues
- Missing venue info: Use "Unknown Venue" or skip venue cards
- Missing ratings: Skip rating distribution card
- Incomplete year (current year): Show "so far" language

### Performance
- Lazy load cards as user scrolls
- Cache calculations in sessionStorage
- Limit animations on low-end devices
- Optimize images for web

### Privacy
- Recaps are private by default
- User can opt-in to make shareable
- No personal data in shared images (just stats)

---

## 11. Future Enhancements (Post-MVP)

1. **Comparison Mode:** Compare this year vs. last year
2. **Friends Comparison:** See how your stats compare to friends
3. **Genre Analysis:** If genre data becomes available
4. **Photo Integration:** Upload concert photos to recap
5. **Playlist Integration:** Generate Spotify playlist of seen artists
6. **Achievement Badges:** Unlock badges for milestones
7. **Animated Video:** Generate shareable video recap
8. **Concert Predictions:** AI suggestions for next year
9. **Email Digest:** Automated email recap sent in January

---

## 12. Development Timeline

### Phase 1: Core Statistics (Week 1-2)
- Implement recap service functions
- Create basic data calculation logic
- Build year selection component
- Test with sample data

### Phase 2: UI Components (Week 2-3)
- Build individual recap cards
- Implement navigation and progress
- Add animations
- Mobile responsive design

### Phase 3: Polish & Sharing (Week 3-4)
- Implement sharing functionality
- Generate downloadable images
- Add social media integration
- Performance optimization

### Phase 4: Testing & Launch (Week 4)
- User testing
- Bug fixes
- Analytics integration
- Seasonal promotion (December)

---

## 13. Success Metrics

### Key Performance Indicators
1. **Engagement Rate:** % of users who view their recap
2. **Completion Rate:** % who scroll through all cards
3. **Share Rate:** % who share on social media
4. **Return Rate:** % who view multiple years
5. **Viral Coefficient:** New signups from shared recaps
6. **Time on Feature:** Average time spent in recap

### Target Goals (First Year)
- 60% of active users view their recap
- 40% complete the full experience
- 15% share on social media
- 5% viral signup conversion

---

## 14. Technical Dependencies

### Required
- Existing `concerts` collection with all fields
- Firestore composite index for date range queries
- User authentication (already implemented)
- React Router for navigation

### Optional (for full experience)
- html-to-image library for download functionality
- Framer Motion for advanced animations
- Web Share API for mobile sharing
- Canvas API for image generation

### External APIs
- None required (all data from existing sources)
- Optional: Social media APIs for direct posting

---

## 15. Accessibility

- Screen reader support for all stats
- Keyboard navigation (arrow keys, tab)
- High contrast mode option
- Reduced motion option for animations
- Alt text for all visual elements
- WCAG 2.1 AA compliance

---

## 16. Analytics & Tracking

### Events to Track
- `recap_viewed` - User enters recap
- `recap_card_viewed` - Each card view
- `recap_completed` - User reaches final card
- `recap_shared` - User shares recap
- `recap_downloaded` - User downloads images
- `recap_year_changed` - User switches years
- `recap_abandoned` - User exits before completion

---

## 17. Marketing & Launch Strategy

### Pre-Launch (November)
- Tease feature on social media
- Email announcement to existing users
- Blog post about year-end trends

### Launch (December 1st)
- Dashboard banner for all users
- Push notification (if enabled)
- Social media campaign
- Influencer partnerships

### Post-Launch (January)
- Reminder to users who haven't viewed
- Share best stats across all users
- "State of Live Music" report using aggregate data

---

## 18. Open Questions

1. Should we allow users to customize which stats appear?
2. Do we want to include friend comparisons in MVP?
3. Should recaps be automatically generated or on-demand?
4. Do we need a "preview" mode for current year before December?
5. Should we send email notifications when recap is ready?

---

## Appendix: Color & Typography Reference

### Colors (HEX)
```css
--stage-black: #0D0C1D;
--electric-violet: #C934E3;
--laser-green: #37FF8C;
--setlist-white: #EDEDED;
--backstage-gray: #7A788E;
```

### Gradients
```css
/* Hero Gradient */
background: linear-gradient(135deg, #C934E3 0%, #37FF8C 100%);

/* Dark Fade */
background: linear-gradient(180deg, #0D0C1D 0%, #1a1a2e 100%);

/* Card Glow */
box-shadow: 0 8px 32px rgba(201, 52, 227, 0.3);
```

### Typography
- **Headers:** Rajdhani, Bold, 32-48px
- **Stats (Large Numbers):** Rajdhani, Bold, 64-96px
- **Body:** Inter, Regular, 14-16px
- **Labels:** Inter, Medium, 12-14px

---

**End of Specification**
