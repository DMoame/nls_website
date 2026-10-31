# AGENTS

## Projekt
NLS Holding Website. Vite + React 19 (JavaScript), React Router, reines CSS.
Inhalte auf Deutsch. Ziel: https://dmoame.github.io/nls-holding-website/

## Befehle
- `npm run dev` – Dev-Server
- `npm run build` – Production-Build
- `npm run preview` – Build lokal testen
- `npm run lint` – oxlint

## Struktur
- `src/pages/` – Seiten, eine Datei pro Route
- `src/components/` – wiederverwendbare UI (Layout, Reveal, SectionHead, ButtonLink, CtaBand)
- `src/data/site.js` – Texte, Navigation, Rechtstexte
- `src/data/leadership.js` – Führungsteam
- `src/styles/` – tokens, base, components, pages

## Regeln
- JS statt TS; keine neuen Dependencies ohne Rückfrage.
- Inhalte in `data/`, nicht hart im JSX duplizieren.
- Design-Tokens aus `tokens.css` nutzen; Primärfarbe Forest `#44693D`.
- Keine Kommentare im Code. Deutsche Texte, keine erfundenen Fakten.
- Neue Route: Seite anlegen, in `src/App.jsx` registrieren, ggf. Navigation in `site.js`.
- Vor Abschluss: `npm run lint` und `npm run build`.
- Deploy: Push auf `main` startet GitHub Actions (Pages). Base-Pfad nicht ändern.
