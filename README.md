# ⚽ World Cup 2026 – Live Football Center

A modern, responsive football tournament dashboard built with React, TypeScript, and Tailwind CSS. Follow tournament statistics, match schedules, live match updates, group standings, top scorers, and knockout-stage progress in one place.

🔴 **Live Website:** [World Cup 2026 – Live Center](https://world-cup-football-lilac.vercel.app/)

---

## ✨ Features

### 🏆 Tournament Dashboard
- Tournament overview and featured match information.
- Upcoming match highlights.
- Tournament statistics and team performance.

### ⚽ Match Center
- Live match section.
- Upcoming match schedules.
- Fixtures and match results.
- Automatic data refresh every 60 seconds.

### 📊 Tournament Statistics
- Group standings and points tables.
- Team goal statistics.
- Top scorers and tournament awards.
- Knockout-stage bracket visualization.

### 🚀 User Experience
- Responsive interface for desktop and mobile.
- Interactive navigation.
- Smooth animations and transitions.
- Loading and background-refresh indicators.
- Automatic retry for failed data requests.
- Notification when live data is unavailable.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| Data Fetching & Caching | TanStack React Query |
| HTTP Client | Axios |
| Routing | React Router |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Heroicons |
| Notifications | SweetAlert2 |
| Date Utilities | date-fns |
| Deployment | Vercel |

---

## 📸 Application Preview

Visit the live application to explore the dashboard and its features.

**Live Demo:** https://world-cup-football-lilac.vercel.app/

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Noman599033/world_cup_football.git
```

### 2. Navigate to the project directory

```bash
cd world_cup_football
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for production

```bash
npm run build
```

### 6. Run ESLint

```bash
npm run lint
```

---

## 🏗️ Application Architecture

The application follows a component-based React architecture.

---

## 🔄 Data Fetching & State Management

The application uses TanStack React Query to manage asynchronous tournament data.

- Separate queries for tournament details, matches, group standings, and top scorers.
- Automatic background refetching every 60 seconds.
- Configured retry handling with exponential backoff.
- Cached query data to improve the user experience.
- Background synchronization without blocking the entire interface.

---

## 🌐 Deployment

The application is deployed on Vercel.

**Live Application:** [https://world-cup-football-lilac.vercel.app/](https://world-cup-football-lilac.vercel.app/)

---

## 🎯 Project Purpose

This project explores modern frontend development using React and TypeScript, with a focus on reusable components, API integration, asynchronous data handling, responsive UI development, and interactive data visualization.

---

## 👨‍💻 Author

**Md. Abdullah-Al-Noman**

Software Engineer | PHP & Laravel | React & TypeScript

- GitHub: [@Noman599033](https://github.com/Noman599033)
- LinkedIn: [abdullah-noman](https://www.linkedin.com/in/abdullah-noman/)

---

## 📄 Disclaimer

This is an independent educational and portfolio project. It is not affiliated with, endorsed by, or officially connected to FIFA or the FIFA World Cup.
