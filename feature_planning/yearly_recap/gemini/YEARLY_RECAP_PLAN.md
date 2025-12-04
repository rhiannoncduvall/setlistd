# Yearly Recap Feature Plan

## Goal
Provide users with a "Spotify Wrapped" style summary of their concert year.

## 1. Data Logic (`src/utils/recapHelpers.js`)
We need to process the flat list of concerts from `getUserConcerts` to generate these metrics for a specific year:

*   **Total Concerts**: Count of events in that year.
*   **Top Artists**: Group by `artist_name`, sort by frequency.
*   **Top Venues**: Group by `venue_name`, sort by frequency.
*   **Busiest Month**: Group by month (derived from `event_date`).
*   **Travel Stats**: Count of unique `venue_city` or `venue_country`.
*   **Average Rating**: Average of `rating` field.

## 2. Components

### `src/pages/YearlyRecap.jsx`
The main container page.
- **Route**: `/recap/:year`
- **Logic**: Fetches user concerts, filters by year, processes stats, renders layout.

### `src/components/recap/RecapStatCard.jsx`
Reusable card for single metrics.
- Props: `icon`, `value`, `label`, `highlight` (boolean).

### `src/components/recap/TopList.jsx`
Reusable list for ranked items.
- Props: `title`, `items` (array of `{name, count}`).

## 3. Routing & Access
*   **New Route**: `/recap/:year` (e.g., `/recap/2024`).
*   **Entry Point**: Add a "View 2024 Recap" button on the `Profile` page (conditionally shown if user has concerts in that year).

## 4. Implementation Steps
1.  **Helpers**: Create `recapHelpers.js` to transform raw Firestore data into the `stats` object.
2.  **Components**: Build the visual components (`RecapStatCard`, `TopList`).
3.  **Page**: Build `YearlyRecap.jsx` integrating the helpers and components.
4.  **Route**: Register the route in `App.jsx`.
5.  **Profile Link**: Add the button to `Profile.jsx`.

## 5. Mockup
See `gemini/recap_mockup.html` for the visual reference.

