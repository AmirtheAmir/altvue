# Altvue

Altvue is a focus timer that turns work sessions into virtual flights between airports. Built with Next.js, React, TypeScript, and MapLibre GL JS, it combines distance-based session durations, animated routes, a countdown, camera controls, and background audio loaded from Supabase.

[Live Demo](https://altvue.vercel.app)

## Overview

Altvue gives focused work a visible start, route, and destination. Users choose departure and arrival airports, browse destinations by session duration, and start a flight whose movement across the map represents elapsed focus time.

The browser manages flight state, timing, map animation, and audio playback. Supabase supplies city and airport data and audio tracks, which load behind an animated loading screen, while a collapsible control panel provides session controls and an instructions view alongside the map.

## Key Features

- **Airport Selection:** Choose departure and destination airports from map markers or picker cards displaying city names, countries, and airport codes.
- **Distance-Based Durations:** Calculate focus sessions from city-to-city distance and browse destinations sorted into duration groups with shortcut buttons.
- **Animated Flight Routes:** Display a curved route between selected airports, an animated plane, and departure and arrival markers during active sessions.
- **Session Controls:** View a countdown, route progress, departure time, and scheduled arrival time; pause, resume, or cancel a flight, with automatic reset on completion.
- **Map Navigation:** Switch between a camera that follows the plane and manual map exploration, or return to the default map view before starting a session.
- **Flight Audio:** Play shuffled background tracks with scheduled seatbelt cues, mute or unmute playback, and pause or resume audio with the session.
- **Performance Monitoring:** Measure the Web Vitals LCP, CLS, INP, FCP, and TTFB, reporting each value and its rating to the browser console and collecting field data from visitors through Vercel Speed Insights.

## Tech Stack

- **Core:** Next.js App Router, React, TypeScript
- **Styling & Animation:** Tailwind CSS, Lottie React
- **Mapping:** MapLibre GL JS, OpenFreeMap
- **Backend & Services:** Supabase Database, Supabase Storage
- **Analytics & Monitoring:** Vercel Analytics, Vercel Speed Insights, Next.js Web Vitals
- **Tooling:** npm, Turbopack, ESLint, PostCSS, SVGR, React Compiler

## Technical Highlights

![Altvue map interface](public/screenshots/Map_one.png)

- **Distance-to-Duration Mapping:** Average airport coordinates define each city center. A Haversine calculation measures distance between cities, then configured distance thresholds assign focus durations from 10 to 120 minutes.
- **Shared Flight Timing:** Timestamp-based helpers derive elapsed time, remaining time, and progress from one flight state. Pause and resume preserve accumulated elapsed time, keeping the countdown and map animation aligned.
- **Custom Route Geometry:** Sampled quadratic Bezier curves become GeoJSON line layers, with longitude wrapping for routes crossing the antimeridian. An animation loop interpolates plane position along the curve and uses projected coordinates to calculate its rotation.
- **Audio Lifecycle Management:** A dedicated hook manages shuffled HTML audio playback, scheduled seatbelt cues, and reduced music volume during cues. Pausing saves pending cue and stop delays so playback can resume with the session.

## Performance

Lab measurements of the live demo with Lighthouse 12.8 on 23 December 2026, reported as the median of three runs per device. Mobile runs simulate a mid-range Android phone on a throttled 4G connection. Ratings follow Google's Web Vitals scale: Good, Needs Improvement, or Poor.

| Metric | Mobile | Desktop | Good Threshold |
| --- | --- | --- | --- |
| Largest Contentful Paint (LCP) | 2.1 s (Good) | 1.3 s (Good) | ≤ 2.5 s |
| Cumulative Layout Shift (CLS) | 0 (Good) | 0 (Good) | ≤ 0.1 |
| First Contentful Paint (FCP) | 1.3 s (Good) | 1.0 s (Good) | ≤ 1.8 s |
| Time to First Byte (TTFB) | 52 ms (Good) | 51 ms (Good) | ≤ 800 ms |
| Total Blocking Time (TBT) | 892 ms (Poor) | 82 ms (Good) | ≤ 200 ms mobile, ≤ 150 ms desktop |

Interaction to Next Paint (INP) requires real user input and cannot be measured in a lab test, so Total Blocking Time is shown as its lab proxy. Field data for all five Web Vitals, including INP, is collected from visitors through Vercel Speed Insights.

## Getting Started

### Clone Repository

```bash
git clone https://github.com/AmirtheAmir/altvue.git
cd altvue
```

### Install Dependencies

```bash
npm install
```
