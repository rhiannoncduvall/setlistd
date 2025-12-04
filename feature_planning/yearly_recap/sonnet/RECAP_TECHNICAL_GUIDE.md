# Yearly Recap - Technical Implementation Guide

This document provides detailed technical specifications for implementing the Yearly Recap feature.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    User Interface                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   NavBar     │  │  Dashboard   │  │   Profile    │  │
│  │  (Entry)     │  │   (Banner)   │  │   (Button)   │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
│         │                  │                  │          │
│         └──────────────────┴──────────────────┘          │
│                            │                             │
│                   ┌────────▼─────────┐                   │
│                   │  YearlyRecap.jsx │                   │
│                   │   (Main Page)    │                   │
│                   └────────┬─────────┘                   │
│                            │                             │
│         ┌──────────────────┼──────────────────┐          │
│         │                  │                  │          │
│    ┌────▼──────┐   ┌───────▼────────┐  ┌─────▼─────┐   │
│    │  RecapNav │   │ RecapCardStack │  │ ShareCard │   │
│    │(Year Sel) │   │  (Swipeable)   │  │  (Export) │   │
│    └───────────┘   └────────┬───────┘  └───────────┘   │
│                              │                           │
│                    ┌─────────┴──────────┐                │
│                    │    Individual      │                │
│                    │   Stat Cards       │                │
│                    │  (12+ components)  │                │
│                    └────────────────────┘                │
└─────────────────────────────────────────────────────────┘
                             │
                    ┌────────▼─────────┐
                    │   recapService   │
                    │  (Calculations)  │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │    Firebase      │
                    │   (concerts)     │
                    └──────────────────┘
```

---

## File Structure

```
src/
├── pages/
│   └── YearlyRecap.jsx              # Main recap page
│
├── components/
│   └── recap/
│       ├── RecapIntro.jsx           # Intro/welcome card
│       ├── RecapTotalConcerts.jsx   # Total concerts stat
│       ├── RecapTopArtist.jsx       # Most-seen artist
│       ├── RecapUniqueArtists.jsx   # Unique artists breakdown
│       ├── RecapFavoriteVenue.jsx   # Top venue
│       ├── RecapMonthlyActivity.jsx # Monthly bar chart
│       ├── RecapRatingDist.jsx      # Rating distribution
│       ├── RecapBestConcert.jsx     # Highest rated show
│       ├── RecapJourney.jsx         # First/last concert
│       ├── RecapTimeline.jsx        # Calendar visualization
│       ├── RecapCitiesTravel.jsx    # Geographic stats
│       ├── RecapFinale.jsx          # Final share card
│       ├── RecapCard.jsx            # Base card wrapper
│       ├── RecapNavigation.jsx      # Year selector
│       ├── RecapProgress.jsx        # Progress dots
│       └── RecapShareButton.jsx     # Share functionality
│
├── services/
│   └── recapService.js              # Recap calculations
│
├── hooks/
│   ├── useRecapData.js              # Data fetching hook
│   ├── useRecapAnimation.js         # Animation control
│   └── useRecapShare.js             # Sharing logic
│
└── utils/
    └── recapCalculations.js         # Pure calculation functions
```

---

## Core Service: recapService.js

### Functions

```javascript
// src/services/recapService.js

import {
  collection,
  query,
  where,
  getDocs,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'

/**
 * Get all concerts for a user in a specific year
 * @param {string} userId 
 * @param {number} year 
 * @returns {Promise<Array>} Array of concert objects
 */
export const getConcertsByYear = async (userId, year) => {
  if (!userId || !year) return []

  try {
    const startDate = Timestamp.fromDate(new Date(year, 0, 1))
    const endDate = Timestamp.fromDate(new Date(year, 11, 31, 23, 59, 59))

    const concertsRef = collection(db, 'concerts')
    const q = query(
      concertsRef,
      where('user_id', '==', userId),
      where('event_date', '>=', startDate),
      where('event_date', '<=', endDate)
    )

    const querySnapshot = await getDocs(q)
    const concerts = []

    querySnapshot.forEach((doc) => {
      concerts.push({
        id: doc.id,
        ...doc.data(),
      })
    })

    // Sort by date ascending
    concerts.sort((a, b) => {
      const dateA = a.event_date?.toDate() || new Date(0)
      const dateB = b.event_date?.toDate() || new Date(0)
      return dateA.getTime() - dateB.getTime()
    })

    return concerts
  } catch (error) {
    console.error('Error fetching concerts by year:', error)
    throw error
  }
}

/**
 * Get all years where user has logged concerts
 * @param {string} userId 
 * @returns {Promise<Array<number>>} Array of years
 */
export const getAvailableYears = async (userId) => {
  if (!userId) return []

  try {
    const concertsRef = collection(db, 'concerts')
    const q = query(concertsRef, where('user_id', '==', userId))
    const querySnapshot = await getDocs(q)

    const years = new Set()

    querySnapshot.forEach((doc) => {
      const data = doc.data()
      if (data.event_date) {
        const date = data.event_date.toDate()
        years.add(date.getFullYear())
      }
    })

    return Array.from(years).sort((a, b) => b - a) // Newest first
  } catch (error) {
    console.error('Error fetching available years:', error)
    throw error
  }
}

/**
 * Calculate all recap statistics for a year
 * @param {Array} concerts - Array of concert objects
 * @returns {Object} Recap statistics object
 */
export const calculateRecapStats = (concerts) => {
  if (!concerts || concerts.length === 0) {
    return null
  }

  // Total concerts
  const totalConcerts = concerts.length

  // Unique artists
  const artistMap = new Map()
  concerts.forEach((concert) => {
    const artistName = concert.artist_name
    if (artistName) {
      if (!artistMap.has(artistName)) {
        artistMap.set(artistName, [])
      }
      artistMap.get(artistName).push(concert)
    }
  })

  const uniqueArtists = artistMap.size

  // Top artist (most seen)
  let topArtist = null
  let topArtistCount = 0
  artistMap.forEach((concerts, artistName) => {
    if (concerts.length > topArtistCount) {
      topArtistCount = concerts.length
      topArtist = {
        name: artistName,
        count: concerts.length,
        dates: concerts.map((c) => c.event_date?.toDate()).filter(Boolean),
      }
    }
  })

  // New vs returning artists (requires historical data comparison)
  // For MVP, we'll mark all as new unless we implement cross-year comparison
  const newArtists = uniqueArtists
  const returningArtists = 0

  // Favorite venue
  const venueMap = new Map()
  concerts.forEach((concert) => {
    const venueName = concert.venue_name
    if (venueName) {
      if (!venueMap.has(venueName)) {
        venueMap.set(venueName, {
          name: venueName,
          city: concert.venue_city,
          country: concert.venue_country,
          count: 0,
        })
      }
      venueMap.get(venueName).count += 1
    }
  })

  let favoriteVenue = null
  venueMap.forEach((venue) => {
    if (!favoriteVenue || venue.count > favoriteVenue.count) {
      favoriteVenue = venue
    }
  })

  // Cities and countries
  const citySet = new Set()
  const countrySet = new Set()
  concerts.forEach((concert) => {
    if (concert.venue_city) citySet.add(concert.venue_city)
    if (concert.venue_country) countrySet.add(concert.venue_country)
  })

  const totalCities = citySet.size
  const totalCountries = countrySet.size

  // Top cities
  const cityMap = new Map()
  concerts.forEach((concert) => {
    const city = concert.venue_city
    if (city) {
      cityMap.set(city, (cityMap.get(city) || 0) + 1)
    }
  })

  const topCities = Array.from(cityMap.entries())
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)

  // Monthly activity
  const monthlyActivity = Array(12).fill(0)
  concerts.forEach((concert) => {
    if (concert.event_date) {
      const date = concert.event_date.toDate()
      const month = date.getMonth()
      monthlyActivity[month] += 1
    }
  })

  const busiestMonthIndex = monthlyActivity.indexOf(
    Math.max(...monthlyActivity)
  )
  const busiestMonth = {
    index: busiestMonthIndex,
    name: new Date(2025, busiestMonthIndex).toLocaleString('en-US', {
      month: 'long',
    }),
    count: monthlyActivity[busiestMonthIndex],
  }

  // Rating statistics
  const concertsWithRatings = concerts.filter((c) => c.rating)
  const totalRatings = concertsWithRatings.length

  const ratingDistribution = [0, 0, 0, 0, 0] // 1-5 stars
  concertsWithRatings.forEach((concert) => {
    const rating = Math.floor(concert.rating)
    if (rating >= 1 && rating <= 5) {
      ratingDistribution[rating - 1] += 1
    }
  })

  const averageRating =
    totalRatings > 0
      ? concertsWithRatings.reduce((sum, c) => sum + c.rating, 0) /
        totalRatings
      : 0

  // Best concert (highest rated)
  const bestConcert = concertsWithRatings.reduce(
    (best, current) => {
      return current.rating > (best?.rating || 0) ? current : best
    },
    null
  )

  // First and last concerts
  const firstConcert = concerts[0]
  const lastConcert = concerts[concerts.length - 1]

  // Longest streak (consecutive weeks with concerts)
  const streak = calculateLongestStreak(concerts)

  // Estimated hours of music (assuming 2.5 hours average per concert)
  const estimatedHours = totalConcerts * 2.5

  return {
    totalConcerts,
    uniqueArtists,
    newArtists,
    returningArtists,
    topArtist,
    favoriteVenue,
    totalCities,
    totalCountries,
    topCities,
    monthlyActivity,
    busiestMonth,
    ratingDistribution,
    averageRating,
    bestConcert,
    firstConcert,
    lastConcert,
    longestStreak: streak,
    estimatedHours,
  }
}

/**
 * Calculate longest streak of concert-going
 * @param {Array} concerts 
 * @returns {number} Longest streak in weeks
 */
const calculateLongestStreak = (concerts) => {
  if (concerts.length === 0) return 0

  const dates = concerts
    .map((c) => c.event_date?.toDate())
    .filter(Boolean)
    .sort((a, b) => a - b)

  let longestStreak = 1
  let currentStreak = 1

  for (let i = 1; i < dates.length; i++) {
    const daysDiff = Math.floor(
      (dates[i] - dates[i - 1]) / (1000 * 60 * 60 * 24)
    )

    if (daysDiff <= 7) {
      // Within a week
      currentStreak++
    } else {
      longestStreak = Math.max(longestStreak, currentStreak)
      currentStreak = 1
    }
  }

  return Math.max(longestStreak, currentStreak)
}

/**
 * Generate shareable image data URL
 * @param {Object} stats - Recap statistics
 * @param {string} year 
 * @returns {Promise<string>} Data URL of generated image
 */
export const generateShareImage = async (stats, year) => {
  // This would use html-to-image or similar library
  // Implementation depends on chosen approach
  // Return a data URL or blob for download/sharing
  
  // Placeholder for now
  return null
}
```

---

## Custom Hooks

### useRecapData.js

```javascript
// src/hooks/useRecapData.js

import { useState, useEffect } from 'react'
import { getConcertsByYear, calculateRecapStats } from '../services/recapService'

export const useRecapData = (userId, year) => {
  const [concerts, setConcerts] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchRecapData = async () => {
      if (!userId || !year) {
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

      try {
        const concertData = await getConcertsByYear(userId, year)
        setConcerts(concertData)

        if (concertData.length > 0) {
          const calculatedStats = calculateRecapStats(concertData)
          setStats(calculatedStats)
        } else {
          setStats(null)
        }
      } catch (err) {
        console.error('Error fetching recap data:', err)
        setError('Failed to load your recap. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchRecapData()
  }, [userId, year])

  return { concerts, stats, loading, error }
}
```

### useRecapAnimation.js

```javascript
// src/hooks/useRecapAnimation.js

import { useState, useEffect, useRef } from 'react'

export const useRecapAnimation = (initialIndex = 0, totalCards = 12) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [direction, setDirection] = useState('forward') // 'forward' or 'backward'
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef(null)

  const goToNext = () => {
    if (currentIndex < totalCards - 1 && !isAnimating) {
      setIsAnimating(true)
      setDirection('forward')
      setCurrentIndex((prev) => prev + 1)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  const goToPrevious = () => {
    if (currentIndex > 0 && !isAnimating) {
      setIsAnimating(true)
      setDirection('backward')
      setCurrentIndex((prev) => prev - 1)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  const goToCard = (index) => {
    if (index >= 0 && index < totalCards && index !== currentIndex && !isAnimating) {
      setIsAnimating(true)
      setDirection(index > currentIndex ? 'forward' : 'backward')
      setCurrentIndex(index)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        goToNext()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        goToPrevious()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, isAnimating])

  // Scroll/swipe detection
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let touchStartY = 0
    let touchStartX = 0

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY
      touchStartX = e.touches[0].clientX
    }

    const handleTouchEnd = (e) => {
      const touchEndY = e.changedTouches[0].clientY
      const touchEndX = e.changedTouches[0].clientX
      const deltaY = touchStartY - touchEndY
      const deltaX = touchStartX - touchEndX

      // Vertical swipe
      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 50) {
        if (deltaY > 0) {
          goToNext()
        } else {
          goToPrevious()
        }
      }
    }

    container.addEventListener('touchstart', handleTouchStart)
    container.addEventListener('touchend', handleTouchEnd)

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [currentIndex, isAnimating])

  return {
    currentIndex,
    direction,
    isAnimating,
    goToNext,
    goToPrevious,
    goToCard,
    containerRef,
    progress: ((currentIndex + 1) / totalCards) * 100,
  }
}
```

### useRecapShare.js

```javascript
// src/hooks/useRecapShare.js

import { useState } from 'react'

export const useRecapShare = (stats, year) => {
  const [sharing, setSharing] = useState(false)

  const shareText = `I attended ${stats?.totalConcerts || 0} concerts in ${year}! Check out my Setlistd year in review 🎵`

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}&hashtags=Setlistd,YearInMusic`
    window.open(url, '_blank')
  }

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      window.location.href
    )}`
    window.open(url, '_blank')
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      return true
    } catch (err) {
      console.error('Failed to copy link:', err)
      return false
    }
  }

  const downloadAsImage = async (elementId) => {
    setSharing(true)
    try {
      // Implementation would use html-to-image library
      // const element = document.getElementById(elementId)
      // const dataUrl = await toPng(element)
      // const link = document.createElement('a')
      // link.download = `setlistd-recap-${year}.png`
      // link.href = dataUrl
      // link.click()
      
      console.log('Download image feature - to be implemented')
    } catch (err) {
      console.error('Failed to generate image:', err)
    } finally {
      setSharing(false)
    }
  }

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `My ${year} Music Recap`,
          text: shareText,
          url: window.location.href,
        })
        return true
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err)
        }
        return false
      }
    }
    return false
  }

  return {
    sharing,
    shareText,
    shareToTwitter,
    shareToFacebook,
    copyLink,
    downloadAsImage,
    nativeShare,
    canNativeShare: !!navigator.share,
  }
}
```

---

## Main Page Component

### YearlyRecap.jsx

```javascript
// src/pages/YearlyRecap.jsx

import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRecapData } from '../hooks/useRecapData'
import { useRecapAnimation } from '../hooks/useRecapAnimation'
import { getAvailableYears } from '../services/recapService'
import NavBar from '../components/common/NavBar'
import RecapNavigation from '../components/recap/RecapNavigation'
import RecapProgress from '../components/recap/RecapProgress'
import RecapCard from '../components/recap/RecapCard'

// Import all stat cards
import RecapIntro from '../components/recap/RecapIntro'
import RecapTotalConcerts from '../components/recap/RecapTotalConcerts'
import RecapTopArtist from '../components/recap/RecapTopArtist'
import RecapUniqueArtists from '../components/recap/RecapUniqueArtists'
import RecapFavoriteVenue from '../components/recap/RecapFavoriteVenue'
import RecapMonthlyActivity from '../components/recap/RecapMonthlyActivity'
import RecapRatingDist from '../components/recap/RecapRatingDist'
import RecapBestConcert from '../components/recap/RecapBestConcert'
import RecapJourney from '../components/recap/RecapJourney'
import RecapTimeline from '../components/recap/RecapTimeline'
import RecapCitiesTravel from '../components/recap/RecapCitiesTravel'
import RecapFinale from '../components/recap/RecapFinale'

const YearlyRecap = () => {
  const { year: urlYear } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [selectedYear, setSelectedYear] = useState(
    urlYear ? parseInt(urlYear) : new Date().getFullYear()
  )
  const [availableYears, setAvailableYears] = useState([])
  const [loadingYears, setLoadingYears] = useState(true)

  const { stats, loading, error } = useRecapData(user?.uid, selectedYear)
  const {
    currentIndex,
    goToNext,
    goToPrevious,
    goToCard,
    containerRef,
    progress,
  } = useRecapAnimation(0, 12)

  // Fetch available years
  useEffect(() => {
    const fetchYears = async () => {
      if (!user?.uid) return

      setLoadingYears(true)
      try {
        const years = await getAvailableYears(user.uid)
        setAvailableYears(years)

        // If URL year not in available years, redirect to most recent
        if (years.length > 0 && !years.includes(selectedYear)) {
          setSelectedYear(years[0])
          navigate(`/recap/${years[0]}`, { replace: true })
        }
      } catch (err) {
        console.error('Error fetching years:', err)
      } finally {
        setLoadingYears(false)
      }
    }

    fetchYears()
  }, [user])

  // Update URL when year changes
  const handleYearChange = (year) => {
    setSelectedYear(year)
    navigate(`/recap/${year}`)
    goToCard(0) // Reset to first card
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-stage-black flex items-center justify-center">
        <div className="text-setlist-white">
          Please sign in to view your recap.
        </div>
      </div>
    )
  }

  if (loadingYears || loading) {
    return (
      <div className="min-h-screen bg-stage-black">
        <NavBar />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-electric-violet"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-stage-black">
        <NavBar />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-laser-green text-stage-black px-6 py-3 rounded-lg hover:bg-opacity-90"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!stats || stats.totalConcerts === 0) {
    return (
      <div className="min-h-screen bg-stage-black">
        <NavBar />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center max-w-md">
            <h2 className="text-3xl font-display text-setlist-white mb-4">
              No concerts logged for {selectedYear}
            </h2>
            <p className="text-backstage-gray mb-6">
              Start logging concerts to see your yearly recap!
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-laser-green text-stage-black px-6 py-3 rounded-lg hover:bg-opacity-90"
            >
              Browse Concerts
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Build cards array based on available stats
  const cards = [
    <RecapIntro key="intro" year={selectedYear} />,
    <RecapTotalConcerts key="total" stats={stats} />,
    stats.topArtist && <RecapTopArtist key="top-artist" stats={stats} />,
    <RecapUniqueArtists key="unique" stats={stats} />,
    stats.favoriteVenue && <RecapFavoriteVenue key="venue" stats={stats} />,
    <RecapMonthlyActivity key="monthly" stats={stats} />,
    stats.averageRating > 0 && <RecapRatingDist key="ratings" stats={stats} />,
    stats.bestConcert && <RecapBestConcert key="best" stats={stats} />,
    <RecapJourney key="journey" stats={stats} />,
    <RecapTimeline key="timeline" stats={stats} year={selectedYear} />,
    stats.totalCities > 0 && <RecapCitiesTravel key="travel" stats={stats} />,
    <RecapFinale key="finale" stats={stats} year={selectedYear} />,
  ].filter(Boolean)

  return (
    <div className="min-h-screen bg-stage-black">
      <NavBar />

      {/* Year Navigation */}
      <RecapNavigation
        selectedYear={selectedYear}
        availableYears={availableYears}
        onYearChange={handleYearChange}
      />

      {/* Progress Indicator */}
      <RecapProgress
        current={currentIndex}
        total={cards.length}
        onDotClick={goToCard}
      />

      {/* Card Container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden"
        style={{ height: 'calc(100vh - 160px)' }}
      >
        <div
          className="transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            display: 'flex',
            width: `${cards.length * 100}%`,
          }}
        >
          {cards.map((card, index) => (
            <div
              key={index}
              className="w-full flex-shrink-0 flex items-center justify-center p-4"
            >
              <RecapCard isActive={index === currentIndex}>
                {card}
              </RecapCard>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-between px-8 max-w-4xl mx-auto">
        <button
          onClick={goToPrevious}
          disabled={currentIndex === 0}
          className="bg-electric-violet bg-opacity-20 hover:bg-opacity-40 disabled:opacity-30 text-setlist-white px-6 py-3 rounded-lg transition-all"
        >
          ← Previous
        </button>
        <button
          onClick={goToNext}
          disabled={currentIndex === cards.length - 1}
          className="bg-electric-violet bg-opacity-20 hover:bg-opacity-40 disabled:opacity-30 text-setlist-white px-6 py-3 rounded-lg transition-all"
        >
          Next →
        </button>
      </div>
    </div>
  )
}

export default YearlyRecap
```

---

## Base Card Component

### RecapCard.jsx

```javascript
// src/components/recap/RecapCard.jsx

import { useEffect, useState } from 'react'

const RecapCard = ({ children, isActive }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    if (isActive) {
      setShouldAnimate(true)
    }
  }, [isActive])

  return (
    <div
      className={`
        bg-gradient-to-br from-stage-black via-stage-black to-electric-violet/10
        rounded-2xl shadow-2xl p-8 md:p-12
        max-w-3xl w-full mx-auto
        border border-backstage-gray border-opacity-30
        transition-all duration-700
        ${shouldAnimate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
      `}
    >
      {children}
    </div>
  )
}

export default RecapCard
```

---

## Example Stat Card Component

### RecapTotalConcerts.jsx

```javascript
// src/components/recap/RecapTotalConcerts.jsx

import { useEffect, useState } from 'react'
import { FaMusic } from 'react-icons/fa'

const RecapTotalConcerts = ({ stats }) => {
  const [count, setCount] = useState(0)
  const targetCount = stats?.totalConcerts || 0

  // Count-up animation
  useEffect(() => {
    if (targetCount === 0) return

    const duration = 2000 // 2 seconds
    const steps = 60
    const increment = targetCount / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= targetCount) {
        setCount(targetCount)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [targetCount])

  return (
    <div className="text-center space-y-8">
      <h2 className="text-2xl md:text-3xl font-display text-setlist-white">
        You attended
      </h2>

      <div className="relative inline-block">
        <div
          className="
            text-8xl md:text-9xl font-black text-electric-violet
            px-12 py-8
            border-4 border-laser-green rounded-2xl
            shadow-[0_0_40px_rgba(55,255,140,0.6)]
          "
        >
          {count}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl md:text-3xl font-display text-setlist-white">
          concerts
        </h3>
        <p className="text-xl text-backstage-gray">in 2025</p>
      </div>

      <div className="flex items-center justify-center gap-3 text-lg text-laser-green">
        <span>That's {targetCount} unforgettable nights of live music!</span>
      </div>

      <div className="flex justify-center gap-4 text-3xl">
        <span className="animate-pulse">🎵</span>
        <span className="animate-pulse delay-100">🎸</span>
        <span className="animate-pulse delay-200">🎤</span>
      </div>
    </div>
  )
}

export default RecapTotalConcerts
```

---

## Routing Setup

### Add to App.jsx

```javascript
// src/App.jsx

import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/common/ProtectedRoute'
// ... other imports
import YearlyRecap from './pages/YearlyRecap'

function App() {
  return (
    <Routes>
      {/* ... existing routes ... */}
      
      <Route
        path="/recap/:year?"
        element={
          <ProtectedRoute>
            <YearlyRecap />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
```

---

## NavBar Entry Point

### Update NavBar.jsx

```javascript
// Add to navigation items in NavBar component

<Link
  to="/recap"
  className="text-setlist-white hover:text-laser-green transition-colors"
>
  Year in Review
</Link>
```

---

## Dashboard Banner Component

### RecapBanner.jsx

```javascript
// src/components/recap/RecapBanner.jsx

import { Link } from 'react-router-dom'
import { FaStar } from 'react-icons/fa'

const RecapBanner = ({ year, concertCount }) => {
  // Only show in December and January
  const now = new Date()
  const currentMonth = now.getMonth()
  const showBanner = currentMonth === 11 || currentMonth === 0 // Dec or Jan

  if (!showBanner || !concertCount || concertCount === 0) {
    return null
  }

  return (
    <div className="mb-8">
      <Link to={`/recap/${year}`}>
        <div
          className="
            bg-gradient-to-r from-electric-violet via-laser-green to-electric-violet
            bg-[length:200%_100%] animate-gradient
            rounded-2xl p-1
            hover:shadow-2xl hover:shadow-electric-violet/50
            transition-all duration-300
          "
        >
          <div className="bg-stage-black rounded-xl p-6 md:p-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FaStar className="text-laser-green text-2xl" />
                  <h2 className="text-2xl md:text-3xl font-display text-setlist-white">
                    YOUR {year} YEAR IN MUSIC
                  </h2>
                  <FaStar className="text-laser-green text-2xl" />
                </div>
                <p className="text-backstage-gray">
                  You attended {concertCount} concerts this year! Ready to see your highlights?
                </p>
              </div>
              <button className="bg-laser-green text-stage-black font-display px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all whitespace-nowrap">
                View Your Recap →
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default RecapBanner
```

---

## Firestore Security Rules

### Update firestore.rules

```
// No changes needed - uses existing concerts collection
// Ensure users can only read their own concerts:

match /concerts/{concertId} {
  allow read: if request.auth != null && 
                 resource.data.user_id == request.auth.uid;
  allow write: if request.auth != null && 
                  request.resource.data.user_id == request.auth.uid;
}
```

---

## Performance Optimizations

### Memoization

```javascript
import { useMemo } from 'react'

// In YearlyRecap component
const memoizedStats = useMemo(() => {
  return calculateRecapStats(concerts)
}, [concerts])
```

### Lazy Loading

```javascript
import { lazy, Suspense } from 'react'

const YearlyRecap = lazy(() => import('./pages/YearlyRecap'))

// In router
<Route
  path="/recap/:year?"
  element={
    <Suspense fallback={<LoadingSpinner />}>
      <ProtectedRoute>
        <YearlyRecap />
      </ProtectedRoute>
    </Suspense>
  }
/>
```

---

## Testing Checklist

- [ ] Recap loads with concerts data
- [ ] All stat cards render correctly
- [ ] Navigation between cards works (arrows, swipe, keyboard)
- [ ] Year selection changes data
- [ ] Empty state shows for years with no concerts
- [ ] Loading states appear correctly
- [ ] Error handling works
- [ ] Mobile responsive on all screen sizes
- [ ] Animations perform smoothly
- [ ] Share functionality works
- [ ] Accessibility features functional

---

**End of Technical Implementation Guide**
