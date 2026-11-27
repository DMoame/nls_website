# New Life Solution – Website

Website von New Life Solution (New Life Solution by Vaterhaus). Gebaut mit Vite, React und reinem CSS.

- Repo: `DMoame/nls_website` (öffentlich, damit GitHub Pages ausgeliefert werden kann)
- Primäre Domain: `https://newlifesolution.eu/` (Cloudflare Tunnel → `vhnls`)
- Pages-Mirror: `https://dmoame.github.io/nls_website/`

## Hosting

- Primär: Cloudflare Tunnel `nls-vhnls` → Caddy auf `vhnls` (`127.0.0.1:8080`). Kein öffentlicher SSH- oder HTTP-Port.
- Mirror/Fallback: GitHub Pages über `.github/workflows/deploy-pages.yml` (Push auf `main`).
- Server-Deploy: `.github/workflows/deploy-server.yml` (manuell), GitHub-hosted Runner + Tailscale-Tag `tag:ci`, `scp` nach `/home/admindominik/nls_website/dist`.
- Base-Pfad: Pages baut mit `VITE_BASE=/nls_website/`, Server-Build mit `VITE_BASE=/`.
- Übergabedoku mit DNS-, Secret- und Freigabeschritten: `HOSTING.md`.

## Inhaltsbasis

Grundlage für Struktur und Inhalte:
- `~/Downloads/Website-Konzept - NLS.pptx` (Struktur/Botschaften; Folie 22 = Strukturvorgabe, Folien 1–19 provisorisch)
- `~/Downloads/NLS - Führungsteam_20260908.docx` (Führungsteam)
- Briefing CJ Tapley (30.09.2026): erste einfache, sehr professionelle Website; News/Investments-Portfolio/Karriere-Offene-Stellen später ausbauen; keine Clipart/KI-Bilder; Kontakt mit zwei Standorten + allgemeinen Mails; Logo `NLS-Logo.png`.

## Entwicklung

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Inhalte im Code

- `src/data/site.js` – Navigation, Texte, Kontaktangaben, Impressum und Datenschutz
- `src/data/leadership.js` – Führungsteam mit Porträts
- `src/assets/torsten-duerr.png`, `src/assets/christopher-tapley.jpg` – Fotos des Führungsteams
- `src/assets/nls-logo.png` – Logo

Impressum und Datenschutz enthalten die übermittelten Angaben und weisen auf den Gründungsstatus hin; eine juristische Person existiert derzeit nicht. Registereintrag, USt-IdNr., weitere Standorte und AGB folgen nach Gründung/Freigabe. Das Kontaktformular öffnet aktuell das Mailprogramm mit vorbereiteter E-Mail an Torsten Dürr; die spätere Umstellung auf einen Maildienst ist in `HOSTING.md` dokumentiert.
