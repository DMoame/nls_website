# NLS Holding – Website

Website der NLS Holding (New Life Solution by Vaterhaus). Gebaut mit Vite, React und reinem CSS.

## Entwicklung

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment

Die Website wird über GitHub Actions auf GitHub Pages veröffentlicht:
https://dmoame.github.io/nls-holding-website/

Jeder Push auf `main` löst den Workflow `.github/workflows/deploy.yml` aus. Der Vite-Base-Pfad
ist auf `/nls-holding-website/` gesetzt. Tiefe Links werden über `public/404.html` aufgefangen.

## Inhalte

- `src/data/site.js` – Texte, Navigation, Rechtstexte (Platzhalter)
- `src/data/leadership.js` – Führungsteam
- Fotos: `src/assets/` (aus dem Führungsteam-Dokument extrahiert)

Rechtliche Angaben (Impressum, Datenschutz, AGB) sind Entwürfe und müssen vor der
Veröffentlichung ergänzt und geprüft werden.
