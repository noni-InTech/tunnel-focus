# Contributing to Tunnel Focus

Thank you for your interest in contributing to **Tunnel Focus**! Whether you are fixing a browser quirk, improving PWA offline caching, or refining the distraction-free UI, your contributions are welcome.

## Core Design Principles

Before submitting changes, keep the core UX rules in mind:
- **Zero List View:** Active tasks and parked items must remain hidden during a focus session until the user ends the session.
- **Local-First & Fast:** Keep dependencies minimal and ensure offline functionality via `localStorage` and the service worker remains intact.
- **Cross-Platform Simplicity:** Features should work reliably across both desktop and mobile browsers (Chrome/Android and Safari/iOS).

## Local Development Setup

1. **Fork and clone the repository:**
   ```bash
   git clone [https://github.com/noni-InTech/tunnel-focus.git](https://github.com/noni-InTech/tunnel-focus.git)
   cd tunnel-focus

Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
(To test mobile PWA features or clipboard/gallery behavior on your phone over local Wi-Fi, run npm run dev -- --host.)

Testing & Verification
Before submitting changes, verify your work locally:

Production Build Check: Ensure Vite bundles cleanly without errors:

Bash
npm run build
Preview Production Build: Test the built app and service worker locally:

Bash
npm run preview
Manual Functional Checks:

Locking in a single task hides the task input.

Parking thoughts, http/https links, and images (via Upload Image or desktop Ctrl + V) saves them to localStorage without displaying them until End Session / Review Parking Lot is clicked.

Toggle Shield Mode enters and exits fullscreen cleanly.

Code Style & Formatting
Follow existing React functional component patterns and hooks in src/App.jsx.

Keep styles minimal, high-contrast, and dark-mode-first in src/index.css.

If a linter or formatter is configured in your environment (e.g., ESLint / Prettier), run it before committing:

Bash
npm run lint
Use clear, conventional commit messages (e.g., feat: add session timer, fix: handle empty clipboard gracefully, docs: update setup instructions).

Submitting a Pull Request (PR)
Create a new branch from main:

Bash
git checkout -b feat/your-feature-name
Commit your changes:

Bash
git add .
git commit -m "feat: describe your change"
Push to your fork:

Bash
git push origin feat/your-feature-name
Open a Pull Request against the main branch of noni-InTech/tunnel-focus:

Clearly describe what problem your PR solves and how it was tested.

Include screenshots or screen recordings if your change affects the UI.
