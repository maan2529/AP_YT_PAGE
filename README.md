# Acharya Prashant Video Library

A React application to browse videos from the Acharya Prashant video library with filtering, sorting, and infinite scroll.

## Features

- 📹 Browse thousands of videos
- 🔍 Filter by category, language (Hindi/English), and year
- 📊 Sort by Latest, Oldest, or Most Viewed
- ♾️ Infinite scroll for seamless browsing
- 📱 Fully responsive design

## Tech Stack

- React 19
- Vite
- React Router DOM
- Axios
- React Spinners

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/AP-web-design.git
cd AP-web-design

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run at `http://localhost:5173`

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── api/axiosInstance.js    # API configuration
├── components/
│   ├── CategoryTabs/       # Category filter tabs
│   ├── FilterSection/      # Sort & Year filters
│   ├── Header/             # App header
│   ├── LanguageButtons/    # Language toggle
│   ├── Loader/             # Loading spinners
│   ├── SortButtons/        # Sort options
│   ├── VideoCard/          # Video card
│   ├── VideoDetailPage/    # Video details
│   ├── VideoGrid/          # Video grid layout
│   ├── YearDropdown/       # Year filter
│   └── YouTubePage/        # Main page
├── App.jsx                 # Routes
└── main.jsx                # Entry point
```

## API

**Base URL:** `https://acharyaprashant.org/api/v2`

| Endpoint | Description |
|----------|-------------|
| `GET /uni/yt` | Fetch videos |
| `GET /uni/category` | Fetch categories |

## Routes

| Route | Description |
|-------|-------------|
| `/` | All videos |
| `/:language` | Filter by language |
| `/:language/:categoryId` | Filter by language & category |
| `/video/:videoId` | Video detail page |


