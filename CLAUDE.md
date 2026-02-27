# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Voice & Tone

This project is tongue-in-cheek, self-aware, and proudly over-engineered. Every comment, test description, and JSDoc treats the codebase like it's a Fortune 500 mission-critical system — while fully acknowledging it's a spinning wheel that picks fake excuses. The humor is dry, corporate-parody, and self-deprecating. Commit to the bit. When writing code, comments, or tests, maintain this energy. Never be sincere about the importance of the work. Always be sincere about the quality of the code.

## Commands

```bash
npm run dev          # Start Vite dev server
npm run build        # Production build to dist/
npm run test         # Run all tests with coverage
npm run test:watch   # Run tests in watch mode
npx vitest run tests/shuffle.test.js   # Run a single test file
```

## Architecture

Single-page Vite app (vanilla JS, no framework). A canvas-based spinning wheel picks a random OOO excuse and formats it for clipboard copy.

**Entry flow:** `index.html` → `src/main.js` (DOM wiring, canvas rendering, spin animation loop) → result display + confetti.

### Source modules (`src/`)

- **excuses.js** — The excuse database (205+ entries). Exports `EXCUSES` array and validation helpers (`isExcuseDatabaseSufficient`, `findDuplicateExcuses`). Has a `MINIMUM_EXCUSE_THRESHOLD` of 200.
- **shuffle.js** — Fisher-Yates shuffle and `pickRandom(arr, count)`. Non-mutating.
- **wheel-math.js** — Pure functions for wheel geometry: segment angles, winning index calculation, label truncation, color cycling, friction/stop detection. `DEFAULT_SEGMENT_COUNT` is 20.
- **message.js** — Formats excuses into OOO messages (plain text for clipboard, HTML for display). Prefix: `"Out of Office:"`.
- **confetti.js** — Canvas-based particle confetti animation. Fires on result reveal.
- **main.js** — Orchestrator. Wires DOM events, manages canvas rendering, runs the spin animation with `requestAnimationFrame`. **Not unit tested** (DOM/canvas dependent).

### Key design decisions

- All styles are inline in `index.html` `<style>` block (no CSS files).
- `main.js` and `confetti.js` are excluded from coverage (`vite.config.js`) since they're DOM/canvas-bound.
- Coverage thresholds are set to 80% across statements, branches, functions, and lines.
- Tests live in `tests/` (not `__tests__` or colocated), one test file per source module.
- Each spin picks a fresh random subset of 20 excuses from the full pool via `pickRandom`.
