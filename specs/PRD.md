# Product Requirements Document (MVP)

**Project Name:** Setlistd  
**Date:** [Insert Date]  
**Status:** Draft

## 1. The "Vibe" & Vision

**One-Liner:** Letterboxd for concerts

**The Vibe:** Fun, exciting, colors inspired by dark concerts and clubs with bright colorful lights accents

**Goal:** Users can have a calendar of past concerts they've attended, a wishlist for future concert dates, and they can see what concerts their friends are going to/have attended. Users can discover new artists and concerts that are upcoming. Should be easy to use on mobile and desktop.

## 2. Target Audience

**Who is this for?** Music lovers. Superfans of music artists. People that love live music and want to share their music interests.

**User Persona:** Someone who is passionate about live music and attends many concerts a year. They have friends with similar interests and want to share them. They have experience with different venues and live shows and want to share their opinions on the performances. This user is always on the look out for new concerts to attend. They want details about the venue (capacity, what time it opens, set times, parking, etc.) and details about the specific tour they're seeing (setlist, what time the artist usually starts playing, what time it ends.)

## 3. Core Features (The "Must-Haves")

For an MVP, limit this to 3-4 features maximum.

- **Feature A:** User Authentication via Google

- **Feature B:** The main dashboard shows popular tours and allows the users to search for a specific tour/artist/show. This should use the setlist.fm API to find the concert information.

- **Feature C:** The user can log a concert that they've attended. They can rate it out of 5 stars and leave a text review.

- **Feature D:** The user can view a list of all the concerts they've logged in their profile. They are listed chronologically with most recent at the top.

- **Feature E:** Users can search other users and add them as friends.

## 4. User Flow (The Logic)

This is critical for "Vibe Coding." AI needs to know the order of operations.

**Onboarding:** User lands on landing page > Clicks "Get Started" -> Sign in via Google.

**Main Action:** Users sees the main dashboard showing popular concerts > User searches for a concert > User navigates to the page for that concert > User clicks button allowing them to log and review that concert

**Result:** User rates out of 5 stars and writes a text review > User clicks "Save."

## 5. Tech Stack (The Constraints)

Be specific. Vibe coding works best when the AI knows the boundaries.

- **Frontend:** React, React Native, Tailwind CSS
- **Backend/BaaS:** Firebase
- **APIs:** Setlist.fm API
- **AI/LLM:** none
- **Deployment:** Vercel

## 6. Data Structure (Rough Draft)

If using a database, how does the data look?

**Users Collection:**
- `id`
- `email`
- `display_name`
- `created_at`

**Concerts Collection:**
- `id`
- `setlistfm_id`
- `event_date`
- `user_id`
- `review`
- `rating`

## 7. UI/UX Guidelines

### Color Palette

- **Background** - "Stage Black" - `#0D0C1D` - Deep, true black to simulate a dark venue/stage.
- **Primary Accent** - "Electric Violet" - `#C934E3` - Neon/UV light effect. Used for active tabs, button glows, and main links.
- **Secondary Accent** - "Laser Green" - `#37FF8C` - Used for positive feedback (e.g., "Setlist Logged"), "Rewatch" status, or star rating.
- **Text/Content** - "Setlist White" - `#EDEDED` - Standard, highly legible content text.
- **Subtext/Date** - "Backstage Gray" - `#7A788E` - Muted color for dates, usernames, and less critical information.

### Typography

- **Primary UI/Body** - Inter (Default) - Humanist sans-serif
- **Headers/Titles** - Rajdhani or Electrolize - Geometric/Technical sans-serif

### Components

- Tailwind CSS

