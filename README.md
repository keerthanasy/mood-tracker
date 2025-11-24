# Mood Tracker - Emoji Board

A beautiful, beginner-friendly React application for tracking daily moods using emojis. Log your emotions, view your mood history, and visualize patterns with an interactive chart.

## Features

- 🎨 **Beautiful UI** - Modern, gradient design with glassmorphism effects
- 😄 **Emoji Mood Selection** - Choose from 5 different moods (Happy, Neutral, Sad, Angry, Tired)
- 📊 **Mood Statistics** - View today's mood, total entries, and streak records
- 📈 **Interactive Chart** - Visualize mood frequency with horizontal bar charts
- 💾 **Data Persistence** - All data is saved to localStorage (survives page refresh)
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with gradients and animations

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and configure the build
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### GitHub Pages

1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json` scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## How It Works

- **Click an emoji** to log your mood for today
- **Mood history** shows all your previous entries sorted by date
- **Chart visualization** displays how often you've selected each mood
- **Data persistence** - Your moods are saved in browser localStorage
- **Daily reset** - Each new day, you can log a fresh mood

## Project Structure

```
mood-tracker/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # React entry point
│   └── style.css        # Application styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## Learning Concepts

This project demonstrates:
- React `useState` hook for state management
- React `useEffect` hook for side effects
- React `useMemo` hook for performance optimization
- Conditional rendering in JSX
- Immutable state updates
- LocalStorage for data persistence
- TypeScript type safety
- Modern CSS with gradients and animations

## License

MIT License - Feel free to use this project for learning

