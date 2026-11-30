# AGENTS

## Projekt
New Life Solution Website (New Life Solution by Vaterhaus). Vite + React 19 (JavaScript), React Router, reines CSS.
Inhalte auf Deutsch. Primärdomain: https://newlifesolution.eu/ (Hosting auf `vhnls` via Cloudflare Tunnel). GitHub Pages läuft zusätzlich als öffentlicher Mirror unter https://dmoame.github.io/nls_website/; Repo ist öffentlich.

## Inhaltsbasis (Quelle der Wahrheit)
- `~/Downloads/Website-Konzept - NLS.pptx` – Struktur/Botschaften/Zielgruppen. **Folie 22 = Struktur-Vorgabe**, Folien 1–19 = provisorische Content-Ideen (auszuarbeiten). Folie 20 gute, Folie 21 schlechte Website-Beispiele (Unternehmensgruppen).
- `~/Downloads/NLS - Führungsteam_20260908.docx` – Führungsteam (Profile, Rollen, Kontakte, Bios, Bilder) als Basis für Seite „Über uns/Team“.
- Briefing CJ Tapley (30.09.2026, an Dominik/Lukas/Torsten): erste einfache, sehr professionelle und schlichte Website (noch wenig Inhalt).

### Kernaussagen & Vorgaben (Konzept + Briefing)
- **Zielgruppen:** Banken & Investoren, Gründer/Firmeninhaber, potenzielle Mitarbeitende (erfahrene Profis, klares Konzept, Mehrwert als Teil der Gruppe, purpose-driven).
- **Prinzip/Positionierung:** Beteiligung → Entwicklung → Wachstum; purpose-driven Unternehmensplattform/Infrastruktur & Netzwerk für Gründer; stärkenorientiertes, flexibles Arbeitsmodell; wirtschaftliche Stärke ermöglicht gesellschaftliche Wirkung (Vaterhaus/New Life Solution Purpose).
- **Phasing:** News sowie „Investments/Portfolio“ und „Karriere/Offene Stellen“ erst in späterer Phase (nach operativem Start). Erste Version = Kernseiten gemäß Folie 22.
- **Design:** noch offen; bisheriges Farbkonzept ggf. übernehmen (ursprünglich für Office, Wirkung auf Website prüfen). **Keine Clipart/KI-Bilder** – in Entwürfen Platzhalter verwenden, bis geeignete Bildoptionen feststehen.
- **Rechtliches:** Impressum/Datenschutz (Inhalte TBD), keine AGB bis Gründung; New Life Solution ist in Gründung, eine juristische Person existiert derzeit nicht; nur essenzielle Cookies.
- Inhalte daran ausrichten; keine Fakten erfinden. Rechtstexte sind Platzhalter bis zur Freigabe.

## Befehle
- `npm run dev` – Dev-Server
- `npm run build` – Production-Build
- `npm run preview` – Build lokal testen
- `npm run lint` – oxlint

## Struktur
- `src/pages/` – Seiten, eine Datei pro Route
- `src/components/` – wiederverwendbare UI (Layout, Reveal, SectionHead, ButtonLink, CtaBand)
- `src/data/site.js` – Texte, Navigation, Rechtstexte
- `src/data/leadership.js` – Führungsteam (Basis: Word-Dokument)
- `src/styles/` – tokens, base, components, pages

## Regeln
- JS statt TS; keine neuen Dependencies ohne Rückfrage.
- Inhalte in `data/`, nicht hart im JSX duplizieren.
- Design-Tokens aus `tokens.css` nutzen; Primärfarbe Forest `#44693D`.
- Keine Kommentare im Code. Deutsche Texte, keine erfundenen Fakten.
- Neue Route: Seite anlegen, in `src/App.jsx` registrieren, ggf. Navigation in `site.js`.
- Vor Abschluss: `npm run lint` und `npm run build`.
- Deploy: Push auf `main` startet `.github/workflows/deploy-pages.yml` (Pages-Mirror, Base `/nls_website/`). `.github/workflows/deploy-server.yml` wird manuell gestartet (Server, Base `/`).
- Hosting/Übergabe: `HOSTING.md` ist Source of Truth für Cloudflare, DNS, Secrets und offene Schritte. Das Repo ist öffentlich, damit Pages ausgeliefert werden kann.
