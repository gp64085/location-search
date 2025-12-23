# Location Search App

A React application that allows users to search for locations and view them on an interactive map. Built with React, TypeScript, Vite, and Leaflet.

## Features

- **Location Search**: Search for places using the Nominatim API
- **Interactive Map**: View search results on a Leaflet map with OpenStreetMap tiles
- **Real-time Navigation**: Click "Go" to fly to selected locations on the map
- **Responsive Design**: Clean UI built with Tailwind CSS

<img width="1918" height="913" alt="image" src="https://github.com/user-attachments/assets/2002aac8-e4b7-4066-88af-fc193aaa2a94" />


## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **Leaflet** and **React-Leaflet** for interactive maps
- **Tailwind CSS** for styling
- **Nominatim API** for geocoding and location search

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Project Structure

```
src/
├── api/
│   ├── Place.ts          # Place interface definition
│   └── search.ts         # Nominatim API integration
├── components/
│   ├── LocationSearch.tsx # Search form and results
│   └── Map.tsx           # Leaflet map component
├── App.tsx               # Main application component
└── main.tsx              # Application entry point
```

## How It Works

1. Enter a location name in the search box
2. Submit the form to search using the Nominatim API
3. Browse the list of found locations
4. Click "Go" to navigate to a location on the map
5. The map will smoothly fly to the selected coordinates
