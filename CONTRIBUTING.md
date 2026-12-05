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
