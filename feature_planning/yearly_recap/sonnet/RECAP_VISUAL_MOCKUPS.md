# Yearly Recap - Detailed Visual Mockups

This document provides detailed ASCII art mockups and component specifications for the Yearly Recap feature.

---

## Component Library for Recap Cards

### Base Card Template
```
╔═══════════════════════════════════════════════════════════╗
║                    [● ● ● ● ○ ○ ○ ○]                      ║
║                   Progress Indicator                       ║
║                                                            ║
║                                                            ║
║                     [MAIN CONTENT]                         ║
║                                                            ║
║                                                            ║
║                                                            ║
║                                                            ║
║                    [SECONDARY INFO]                        ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝
```

### Card Dimensions
- **Desktop:** 800px × 600px (4:3 ratio)
- **Mobile:** 375px × 667px (iPhone SE)
- **Tablet:** 768px × 1024px

### Spacing System
- **XS:** 4px
- **SM:** 8px  
- **MD:** 16px
- **LG:** 24px
- **XL:** 32px
- **2XL:** 48px
- **3XL:** 64px

---

## Detailed Card Layouts

### 1. INTRO CARD - Animated Entry
```
╔═══════════════════════════════════════════════════════════╗
║                                                            ║
║                         ✦ ✦ ✦                             ║
║                                                            ║
║                                                            ║
║          ███████   ███████   ███████   █████              ║
║               ██   ██   ██        ██   ██                 ║
║          ███████   ██   ██   ███████   █████              ║
║          ██        ██   ██   ██             ██            ║
║          ███████   ███████   ███████   █████              ║
║                                                            ║
║                                                            ║
║                 ╔═══════════════════════╗                 ║
║                 ║ YOUR YEAR IN LIVE     ║                 ║
║                 ║      MUSIC            ║                 ║
║                 ╚═══════════════════════╝                 ║
║                                                            ║
║                                                            ║
║                        ↓                                   ║
║                  Scroll to Begin                           ║
║                                                            ║
║                         ✦ ✦ ✦                             ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Animation Sequence:
1. Stars fade in (0-0.5s)
2. "2025" appears with glow effect (0.5-1.5s)
3. "YOUR YEAR IN LIVE MUSIC" slides up (1.5-2s)
4. Scroll indicator pulses (2s+)

Background: Radial gradient from center
  - Center: rgba(201, 52, 227, 0.3) [Electric Violet]
  - Edge: #0D0C1D [Stage Black]
```

---

### 2. TOTAL CONCERTS - Big Number Reveal
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●○○○○○○○○] 2/12                      ║
║                                                            ║
║                                                            ║
║                    You attended                            ║
║                                                            ║
║                 ┏━━━━━━━━━━━━━┓                           ║
║                 ┃             ┃                            ║
║                 ┃     24      ┃                            ║
║                 ┃             ┃                            ║
║                 ┗━━━━━━━━━━━━━┛                           ║
║                                                            ║
║                  concerts                                  ║
║                   in 2025                                  ║
║                                                            ║
║              That's 24 unforgettable                       ║
║              nights of live music!                         ║
║                                                            ║
║                      🎵 🎸 🎤                              ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Number "24" Styling:
- Font Size: 96px
- Font Weight: 900 (Black)
- Color: #C934E3 (Electric Violet)
- Text Shadow: 0 0 40px rgba(201, 52, 227, 0.8)
- Animation: Count up from 0 over 2 seconds

Box Styling:
- Border: 4px solid #37FF8C (Laser Green)
- Border Radius: 16px
- Glow: 0 0 24px rgba(55, 255, 140, 0.6)
- Padding: 32px 64px
```

---

### 3. TOP ARTIST - Featured Spotlight
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●○○○○○○○] 3/12                      ║
║                                                            ║
║                                                            ║
║               YOUR TOP ARTIST OF 2025                      ║
║                                                            ║
║            ╭─────────────────────────────╮                ║
║            │                             │                ║
║            │      [Artist Silhouette]    │                ║
║            │           🎸                │                ║
║            │                             │                ║
║            ╰─────────────────────────────╯                ║
║                                                            ║
║                  Taylor Swift                              ║
║                                                            ║
║                ━━━━━━━━━━━━━━━━━                          ║
║                                                            ║
║               You saw them 3 times!                        ║
║                                                            ║
║         📅  Mar 15  |  Jun 22  |  Nov 8                    ║
║                                                            ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Artist Name Styling:
- Font Size: 48px
- Font Family: Rajdhani Bold
- Color: #EDEDED (Setlist White)
- Letter Spacing: 2px

Icon Box:
- Size: 200px × 200px
- Background: Linear gradient (180deg, #C934E3 0%, #37FF8C 100%)
- Border Radius: 50% (circular)
- Icon Size: 80px
- Icon Color: #0D0C1D

Dates Section:
- Font Size: 14px
- Color: #7A788E (Backstage Gray)
- Calendar Icon: #37FF8C
```

---

### 4. UNIQUE ARTISTS - Split Stats
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●●○○○○○○] 4/12                      ║
║                                                            ║
║                                                            ║
║            YOU EXPERIENCED THE MAGIC OF                    ║
║                                                            ║
║                        18                                  ║
║                  unique artists                            ║
║                                                            ║
║    ┌─────────────────────────────────────────────┐        ║
║    │                                             │        ║
║    │     🆕   12 NEW ARTISTS                     │        ║
║    │                                             │        ║
║    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │        ║
║    │                                             │        ║
║    │     🔁   6 ARTISTS YOU SAW AGAIN           │        ║
║    │                                             │        ║
║    └─────────────────────────────────────────────┘        ║
║                                                            ║
║           Expanding your musical horizons! 🌟             ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Stats Box Styling:
- Background: rgba(55, 255, 140, 0.1)
- Border: 2px solid rgba(55, 255, 140, 0.3)
- Border Radius: 12px
- Padding: 24px
- Backdrop Filter: blur(10px)

Icon Styling:
- Size: 24px
- Margin Right: 12px
- Emoji with glow effect

Divider:
- Height: 2px
- Background: linear-gradient(90deg, 
    transparent 0%, 
    #C934E3 50%, 
    transparent 100%)
```

---

### 5. VENUE SPOTLIGHT - Location Focus
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●●●○○○○○] 5/12                      ║
║                                                            ║
║                                                            ║
║              YOUR GO-TO VENUE THIS YEAR                    ║
║                                                            ║
║                                                            ║
║                 ╔═══════════════════╗                     ║
║                 ║                   ║                      ║
║                 ║     🏛️             ║                      ║
║                 ║                   ║                      ║
║                 ╚═══════════════════╝                     ║
║                                                            ║
║              Madison Square Garden                         ║
║             New York City, New York                        ║
║                                                            ║
║              ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀                          ║
║                                                            ║
║               You visited 4 times                          ║
║                                                            ║
║        Clearly you know where the good shows are!         ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Venue Icon Box:
- Size: 150px × 150px
- Background: #0D0C1D
- Border: 3px solid #37FF8C
- Icon: 80px, #37FF8C
- Glow: 0 0 20px rgba(55, 255, 140, 0.4)

Location Text:
- Primary (Venue): 32px, Bold, #EDEDED
- Secondary (City): 16px, Regular, #7A788E
- Text Align: Center
```

---

### 6. MONTHLY ACTIVITY - Bar Chart
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●●●●○○○○] 6/12                      ║
║                                                            ║
║                                                            ║
║             YOUR BUSIEST MONTH WAS                         ║
║                                                            ║
║                    ╔═══════╗                              ║
║                    ║  JULY ║                              ║
║                    ╚═══════╝                              ║
║                                                            ║
║                                                            ║
║      J   F   M   A   M   J   J   A   S   O   N   D       ║
║                                                            ║
║     ██  ███  ██  ████ ███ ████ █████████ ███ ████ ███     ║
║     ██  ███  ██  ████ ███ ████ █████████ ███ ████ ███     ║
║     ██  ███  ██  ████ ███ ████ █████ ██  ███ ████ ███     ║
║     ██  ███  ██  ████ ███ ████ █████ ██  ███ ████ ███     ║
║    ────────────────────────────────────────────────       ║
║     2    3    2    5   3    4    7    6   5   3    4      ║
║                                                            ║
║              You attended 5 concerts! 🔥                  ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Bar Chart Styling:
- Bar Width: 30px
- Spacing: 10px
- Max Height: 150px
- Base Color: #7A788E (Backstage Gray)
- Highlight (July): #C934E3 with glow
- Animation: Bars grow from bottom, stagger 50ms each

Month Label:
- Font Size: 12px
- Color: #7A788E
- Highest month highlighted in #C934E3

Count Numbers:
- Font Size: 10px
- Color: #EDEDED
- Below baseline
```

---

### 7. RATING DISTRIBUTION - Horizontal Bars
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●●●●●○○○] 7/12                      ║
║                                                            ║
║                                                            ║
║                   YOUR RATINGS RECAP                       ║
║                                                            ║
║                                                            ║
║   ⭐⭐⭐⭐⭐   ████████████████████████  12                ║
║                                                            ║
║   ⭐⭐⭐⭐     ████████████████          8                 ║
║                                                            ║
║   ⭐⭐⭐       ████████                  3                 ║
║                                                            ║
║   ⭐⭐         ████                      1                 ║
║                                                            ║
║   ⭐           ▒                         0                 ║
║                                                            ║
║                                                            ║
║         ╔═══════════════════════════════╗                 ║
║         ║  Average: 4.3 ⭐              ║                 ║
║         ║  That's impressive!           ║                 ║
║         ╚═══════════════════════════════╝                 ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Bar Styling:
- Max Width: 400px (scales to data)
- Height: 24px per bar
- Spacing: 12px vertical
- Fill: #37FF8C (Laser Green)
- Empty: rgba(122, 120, 142, 0.2)
- Border Radius: 4px
- Animation: Fill left-to-right over 1s

Stars:
- Size: 20px
- Color: #FFD700 (Gold)
- Glow: 0 0 8px rgba(255, 215, 0, 0.6)

Average Box:
- Background: rgba(201, 52, 227, 0.2)
- Border: 2px solid #C934E3
- Padding: 16px 24px
- Border Radius: 8px
```

---

### 8. BEST CONCERT - Trophy Card
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●●●●●●○○] 8/12                      ║
║                                                            ║
║                                                            ║
║         🏆  YOUR TOP-RATED SHOW OF 2025  🏆               ║
║                                                            ║
║                      ✧･ﾟ: *✧･ﾟ:*                          ║
║                                                            ║
║                     Radiohead                              ║
║                 Glastonbury Festival                       ║
║                   June 22, 2025                            ║
║                                                            ║
║                  ⭐ ⭐ ⭐ ⭐ ⭐                              ║
║                                                            ║
║                      ▔▔▔▔▔▔▔                              ║
║                                                            ║
║         ╭─────────────────────────────╮                   ║
║         │  "Absolutely mind-blowing!  │                   ║
║         │   Best concert of my        │                   ║
║         │   entire life..."           │                   ║
║         ╰─────────────────────────────╯                   ║
║                                                            ║
║                      ✧･ﾟ: *✧･ﾟ:*                          ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Trophy Styling:
- Size: 48px
- Color: Linear gradient (gold to yellow)
- Animation: Bounce and sparkle on load

Artist/Event Text:
- Artist: 36px, Bold, #EDEDED
- Venue: 18px, Medium, #C934E3
- Date: 14px, Regular, #7A788E

Quote Box:
- Background: rgba(55, 255, 140, 0.15)
- Border: 1px solid rgba(55, 255, 140, 0.3)
- Padding: 16px
- Border Radius: 8px
- Italic font style
- Max lines: 3, ellipsis if overflow

Stars:
- Size: 32px
- Gold color with pulse animation
```

---

### 9. FIRST & LAST - Timeline Journey
```
╔═══════════════════════════════════════════════════════════╗
║                    [●●●●●●●●●○] 9/12                      ║
║                                                            ║
║                                                            ║
║                 YOUR CONCERT JOURNEY                       ║
║                                                            ║
║     ┌──────────────────────────────────────┐              ║
║     │  🎬  FIRST SHOW OF 2025              │              ║
║     │                                      │              ║
║     │      The Strokes                     │              ║
║     │      January 12, 2025                │              ║
║     └──────────────────────────────────────┘              ║
║                                                            ║
║                    •                                       ║
║                    •                                       ║
║                    •                                       ║
║                    •                                       ║
║                    •                                       ║
║                                                            ║
║     ┌──────────────────────────────────────┐              ║
║     │  🎆  LAST SHOW OF 2025               │              ║
║     │                                      │              ║
║     │      Billie Eilish                   │              ║
║     │      December 28, 2025               │              ║
║     └──────────────────────────────────────┘              ║
║                                                            ║
║              What a year of music! 🎉                      ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Timeline Dots:
- Size: 8px circles
- Color: Gradient #C934E3 to #37FF8C
- Vertical spacing: 16px
- Connecting line: 2px, dashed

Event Boxes:
- Background: rgba(13, 12, 29, 0.8)
- Border: 2px solid #C934E3 (first) / #37FF8C (last)
- Padding: 20px
- Border Radius: 12px
- Box Shadow: 0 4px 16px rgba(0,0,0,0.4)

Icons:
- Size: 24px
- Positioned top-left inside box
```

---

### 10. CALENDAR TIMELINE - Visual Overview
```
╔═══════════════════════════════════════════════════════════╗
║                   [●●●●●●●●●●○] 10/12                     ║
║                                                            ║
║                                                            ║
║            YOUR 2025 CONCERT CALENDAR                      ║
║                                                            ║
║                                                            ║
║    Jan     Feb     Mar     Apr     May     Jun            ║
║     •       ••      •       ••      •      •••            ║
║     ─────────────────────────────────────────             ║
║                                                            ║
║    Jul     Aug     Sep     Oct     Nov     Dec            ║
║   •••••     ••      ••      •       ••      ••            ║
║     ─────────────────────────────────────────             ║
║                                                            ║
║                                                            ║
║            ╔═══════════════════════════╗                  ║
║            ║  Longest streak: 3 weeks  ║                  ║
║            ║      in a row! 🔥         ║                  ║
║            ╚═══════════════════════════╝                  ║
║                                                            ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Concert Dots:
- Size: 12px
- Color: #37FF8C
- Glow: 0 0 8px rgba(55, 255, 140, 0.8)
- Animation: Fade in sequentially

Streak Dot:
- Size: 16px (larger)
- Color: #C934E3
- Pulse animation

Month Labels:
- Font: 12px, Mono
- Color: #7A788E
- Uppercase

Streak Badge:
- Background: Linear gradient
- Border Radius: 20px
- Icon: Fire emoji or flame icon
```

---

### 11. CITIES & TRAVEL - Geographic Stats
```
╔═══════════════════════════════════════════════════════════╗
║                   [●●●●●●●●●●●○] 11/12                    ║
║                                                            ║
║                                                            ║
║             YOU TRAVELED FAR FOR MUSIC                     ║
║                                                            ║
║        ╔══════════════════════════════════╗               ║
║        ║  Concerts across  8  cities      ║               ║
║        ║       In  2  countries           ║               ║
║        ╚══════════════════════════════════╝               ║
║                                                            ║
║                                                            ║
║        🏙️  TOP CITIES:                                    ║
║                                                            ║
║        ┌────────────────────────────┐                     ║
║        │ 1. New York City  8 shows  │                     ║
║        ├────────────────────────────┤                     ║
║        │ 2. Los Angeles    6 shows  │                     ║
║        ├────────────────────────────┤                     ║
║        │ 3. Chicago        4 shows  │                     ║
║        └────────────────────────────┘                     ║
║                                                            ║
║                                                            ║
║           Adventure level: World Traveler! 🌍             ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Stats Box:
- Background: rgba(201, 52, 227, 0.15)
- Border: 2px dashed #C934E3
- Padding: 16px 32px

City List:
- Background: rgba(55, 255, 140, 0.1)
- Border: 1px solid rgba(55, 255, 140, 0.3)
- Each row: 40px height
- Dividers: 1px solid rgba(55, 255, 140, 0.2)
- Number color: #C934E3
- City name: #EDEDED
- Show count: #7A788E

Badge:
- Position: Bottom center
- Font: 14px, Italic
- Color: #37FF8C
```

---

### 12. FINALE - Share & Celebrate
```
╔═══════════════════════════════════════════════════════════╗
║                   [●●●●●●●●●●●●] 12/12                    ║
║                                                            ║
║                                                            ║
║                 THAT'S A WRAP! 🎉                          ║
║                                                            ║
║          24 concerts  •  18 artists                        ║
║          8 cities  •  4.3★ average                         ║
║                                                            ║
║                                                            ║
║          Here's to even more live                          ║
║            music in 2026! 🎸                               ║
║                                                            ║
║                                                            ║
║      ┌───────────────────────────────────┐                ║
║      │   📤  Share Your Recap            │                ║
║      └───────────────────────────────────┘                ║
║                                                            ║
║      ┌───────────────────────────────────┐                ║
║      │   💾  Download as Images          │                ║
║      └───────────────────────────────────┘                ║
║                                                            ║
║      ┌───────────────────────────────────┐                ║
║      │   📅  View Previous Years         │                ║
║      └───────────────────────────────────┘                ║
║                                                            ║
╚═══════════════════════════════════════════════════════════╝

Animation:
- Confetti particles falling
- Stats appear with typewriter effect
- Buttons slide in from bottom

Button Styling:
- Width: 300px
- Height: 48px
- Background: rgba(55, 255, 140, 0.2)
- Border: 2px solid #37FF8C
- Border Radius: 24px (pill shape)
- Hover: Background fills with #37FF8C
- Transition: 0.3s ease

Progress Complete:
- All dots filled #C934E3
- Glow effect around bar
```

---

## Mobile-Specific Layouts

### Mobile Card (375px width)
```
┌─────────────────────────────┐
│        [●●●○○○○○] 3/8       │
│                             │
│                             │
│      YOUR TOP ARTIST        │
│                             │
│    ╭───────────────╮        │
│    │      🎸       │        │
│    ╰───────────────╯        │
│                             │
│     Taylor Swift            │
│                             │
│   You saw them 3 times      │
│                             │
│   📅 Mar • Jun • Nov        │
│                             │
│       [Swipe →]             │
│                             │
└─────────────────────────────┘

Changes from Desktop:
- Reduced padding (16px vs 32px)
- Smaller font sizes (60% of desktop)
- Simplified layouts
- Touch-friendly buttons (min 44px)
- Swipe indicators
- Fewer stats per card
```

---

## Component Reusability

### Shared Components

1. **RecapCard** (Base container)
   - Props: `children`, `progressIndex`, `totalCards`, `bgGradient`
   
2. **StatNumber** (Large number display)
   - Props: `value`, `label`, `animate`, `color`
   
3. **ProgressDots** (Navigation indicator)
   - Props: `current`, `total`, `onDotClick`
   
4. **GradientBox** (Highlighted containers)
   - Props: `children`, `variant` ('violet' | 'green' | 'gradient')
   
5. **ShareButton** (Social sharing)
   - Props: `platform`, `data`, `onClick`

---

## Accessibility Features

### Screen Reader Announcements
```
Card 1 of 12: Welcome to your 2025 recap
Card 2 of 12: Total concerts attended: 24
Card 3 of 12: Top artist: Taylor Swift, seen 3 times
...
```

### Keyboard Navigation
- Arrow Keys: Navigate between cards
- Enter: Select/activate buttons
- Esc: Exit recap
- Tab: Focus interactive elements
- Space: Same as Enter

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  .recap-card {
    animation: none;
    transition: none;
  }
  
  .stat-number {
    /* Show final value immediately */
    counter-increment: none;
  }
}
```

---

## Print/Export Styles

### Image Export Dimensions
- Social Media Square: 1080px × 1080px
- Instagram Story: 1080px × 1920px
- Twitter Card: 1200px × 675px
- Facebook Post: 1200px × 630px

### Export Layout
```
┌────────────────────────────┐
│                            │
│    [Setlistd Logo]         │
│                            │
│      YOUR 2025 RECAP       │
│                            │
│   ┌──────────────────┐     │
│   │  24 CONCERTS     │     │
│   │  18 ARTISTS      │     │
│   │  8 CITIES        │     │
│   │  4.3★ AVG        │     │
│   └──────────────────┘     │
│                            │
│   TOP ARTIST:              │
│   Taylor Swift (3×)        │
│                            │
│   setlistd.com/recap       │
│                            │
└────────────────────────────┘
```

---

**End of Visual Mockups Document**
