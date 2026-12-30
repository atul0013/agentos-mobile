# AgentOS Mobile — starter v0.1

A mobile-first PWA dashboard prototype for a future multi-agent system.

## What works now
- Responsive dashboard for Android/mobile browsers
- Specialist agent overview
- Create and clear demo tasks
- Saves demo tasks in this browser's local storage
- PWA manifest and service-worker caching (when hosted over HTTPS)

## Important limitation
This is only the front-end prototype. It does **not** connect to an AI model, run agents, browse the web, or execute tasks. The task queue is local to the current browser/device.

## Zero-budget next steps
1. Create a GitHub account if you do not already have one.
2. Create a public repository named `agentos-mobile`.
3. Upload the files in this folder to the repository root.
4. In repository Settings → Pages, deploy from the `main` branch and `/ (root)`.
5. Open the published HTTPS URL on Android Chrome. Use the browser menu → Add to Home screen / Install app if available.

## Next development phase
Add a small backend and a model provider. Free hosting and model quotas change and may sleep or have limits; a truly autonomous multi-agent system cannot be guaranteed to run indefinitely at zero cost. Keep API keys on the server, never in `app.js` or other browser files.
