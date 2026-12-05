# Tunnel Focus

![Build Status](https://img.shields.io/badge/build-passing-10b981?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Version](https://img.shields.io/badge/version-1.0.0-zinc?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-installable-8b5cf6?style=flat-square)

A zero-clutter, offline-first Progressive Web App (PWA) that locks you onto one active task while capturing distracting thoughts, links, and images into a hidden parking lot until your session ends.

## Key Features

- **Single-Target Lock:** Displays only your current active task in high-contrast typography—hiding your backlog while you work.
- **Hidden Distraction Parking Lot:** Dump random thoughts, URLs, or images mid-session without seeing the list until you click **End Session / Review Parking Lot**.
- **Smart Auto-Tagging & Media Support:** Automatically classifies inputs as `[LINK]`, `[THOUGHT]`, or `[IMAGE]`, with client-side canvas compression for screenshots and gallery uploads.
- **1-Tap Clipboard & Desktop Shortcuts:** Supports 1-tap clipboard paste on mobile/desktop, global `Ctrl + V` image pasting on desktop, and a cross-platform **Upload Image** picker.
- **Fullscreen Shield Mode:** Uses the Fullscreen API to hide browser bars and status bar notification triggers during deep work blocks.
- **Local-First Persistence:** Stores tasks and parked items in `localStorage` with service worker caching for instant offline loading.

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- A modern browser (Chrome, Edge, Safari, or Firefox)

## Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/noni-InTech/tunnel-focus.git](https://github.com/noni-InTech/tunnel-focus.git)
   cd tunnel-focus
