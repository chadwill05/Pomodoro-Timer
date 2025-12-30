# 🚀 Retro Pomodoro Timer

A retro-themed Pomodoro timer built with Next.js, featuring three unique themed timers with classic CRT screen effects and vibrant retro styling.

## ✨ Features

- **Three Unique Themes:**
  - 🚀 **Astronaut Mode** - Blast off into productivity with a space-themed timer
  - 🏃 **Runner Mode** - Sprint through your tasks with an athletic theme
  - ⚛️ **Physics Mode** - Power up your focus with a science-themed timer

- **Classic Pomodoro Technique:**
  - 25-minute work sessions
  - 5-minute short breaks
  - 20-minute long breaks (after 4 work sessions)

- **Retro Aesthetics:**
  - CRT screen effect with scanlines
  - Glowing text animations
  - Retro button press effects
  - Vibrant gradient backgrounds
  - Pixel-style typography

- **Full Timer Controls:**
  - Start/Pause functionality
  - Reset timer
  - Skip current session
  - Session counter with visual indicators
  - Progress bar

- **Browser Notifications:**
  - Get notified when work sessions and breaks end

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🎮 How to Use

1. Choose your preferred theme from the home page
2. Click "START" to begin a Pomodoro session
3. Work for 25 minutes
4. Take a 5-minute break
5. After 4 work sessions, take a 20-minute long break
6. Track your completed sessions with the visual counter

## 🛠️ Built With

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

## 📝 License

This project is open source and available for personal and educational use.

## 🎨 Customization

You can easily customize the timer settings by editing the constants in `components/PomodoroTimer.tsx`:

```typescript
const WORK_MIN = 25;
const SHORT_BREAK_MIN = 5;
const LONG_BREAK_MIN = 20;
```

Enjoy your productive sessions! 🍅✨
