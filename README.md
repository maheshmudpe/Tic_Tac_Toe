# Tic Tac Toe

A polished React + Vite Tic Tac Toe game with a creative neon console-inspired interface. The app keeps the classic 3 x 3 gameplay simple while giving the screen a more modern, energetic look with glowing X/O markers, hover interactions, and a responsive board layout.

## Features

- Two-player Tic Tac Toe gameplay
- Automatic winner detection
- Draw detection
- Reset game button
- Distinct visual styles for X and O
- Responsive design for desktop and mobile screens
- Creative dark arcade-style UI with layered board styling
- Keyboard-focus friendly square buttons

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```text
src/
  components/
    Square.jsx      # Reusable board square component
  App.jsx           # Game state, winner logic, and main layout
  App.css           # Main game styling
  index.css         # Global styles and background
  main.jsx          # React entry point
```

## How It Works

The board is stored as an array of nine values. Each click places the current player's mark, checks whether a winner exists, and then switches turns. Winning combinations are defined in `App.jsx`, and the game stops accepting moves after a win or draw.

## Styling Direction

The interface uses a dark futuristic theme with neon accents, a framed board area, glowing X/O symbols, and subtle grid-inspired background details. The styling is written in plain CSS, so it is easy to customize without adding another UI library.
