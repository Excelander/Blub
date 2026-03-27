# AGENTS.md

## Cursor Cloud specific instructions

### Overview

PflegeFuchs is a zero-dependency, static web app prototype (vanilla HTML/CSS/JS). There is no build step, no package manager, and no backend. The UI language is German.

### Running the app

Serve the static files with any HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in Chrome. The app can also be opened directly via `file://` protocol.

### Key files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `app.js` | All interactivity, localStorage persistence |
| `styles.css` | Layout, animations, theming via CSS custom properties |

### Testing & linting

There are no automated tests or lint configurations in this project. Manual browser testing is the primary validation method. Verify profile creation, query mode, and personalization features work via the browser.

### Gotchas

- All data is stored in the browser's `localStorage`; clearing browser data resets the app state.
- The animated fox speed is controlled via the CSS custom property `--fox-speed`.
