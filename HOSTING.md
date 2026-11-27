# NLS-Hosting – Übergabedoku

Stand: 2026-11-27. Diese Datei ist die Source of Truth für Cloudflare, DNS, Secrets und offene Schritte.

## Ziel

- Primär: `https://newlifesolution.eu/` über Cloudflare Tunnel auf `vhnls`.
- Mirror/Fallback: `https://dmoame.github.io/nls_website/` über GitHub Pages (Repo öffentlich).
- `www.newlifesolution.eu`, `newlifesolution.org`, `newlifesolution.de`, `newlifesolution.at` → 301 auf `https://newlifesolution.eu/`.
- Kein öffentlicher SSH-Port, kein Port-Forward am Router, kein selbst gehosteter GitHub Runner.

## Aktueller Stand

### Erledigt

- Cloudflare-Konto (Anmeldung mit GitHub `DMoame`) ist angelegt.
- Zone `newlifesolution.eu` ist bei Cloudflare aktiv; Nameserver sind `rene.ns.cloudflare.com` und `stephane.ns.cloudflare.com`.
- DNS-Import enthält MX `0 newlifesolution-eu.mail.protection.outlook.com.`, TXT `v=spf1 include:spf.protection.outlook.com -all` und TXT `MS=ms35791483`.
- DNS: Tunnel-Records für `@` und `www`; MX und beide TXT-Records unverändert. `autodiscover` ist DNS only.
- Cloudflare-Tunnel `nls-vhnls`, ID `33d4d0ad-115c-42b6-b60a-69df92e6f257`, läuft mit vier registrierten Verbindungen.
- Cloudflare-Routen: `@ newlifesolution.eu` und `www.newlifesolution.eu` → `HTTP 127.0.0.1:8080`. Nicht HTTPS.
- Server `vhnls`: Caddy läuft als Container `nls-caddy` auf `127.0.0.1:8080`; `dist/` ist vorhanden.
- `cloudflared` läuft als Container `nls-cloudflared` mit `network_mode: host` und `TUNNEL_TOKEN` aus `/home/admindominik/nls_website/cloudflared/token.env`.
- Redirects `.org`, `.de`, `.at` sind bei Helloly als URL-Weiterleitung auf `https://newlifesolution.eu/` gesetzt.
- Deploy-Key: öffentlicher Teil liegt auf `vhnls` in `authorized_keys`; privater Teil als GitHub Secret `NLS_DEPLOY_KEY`.
- GitHub Secrets `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `CLOUDFLARE_TUNNEL_TOKEN` sind gesetzt; lokale Deploy-Keys entfernt.
- Repo ist öffentlich; Pages-Deploy läuft erfolgreich. Aktueller Stand: Commit `fee755f`.
- Verifiziert: `.eu` 200, `www` 301 → `.eu`, `.org/.de/.at` 301 → `.eu`, `/impressum` und `/datenschutz` 200, Pages-Mirror 200.
- Kontaktformular auf `/kontakt` mit eigener E-Mail-Adresse, Betreff und Nachricht; `Senden` öffnet aktuell das Mailprogramm mit einer vorbereiteten E-Mail an `Torsten.Duerr@NewLifeSolution.eu`.

### Noch offen

- Tailscale-OAuth-Client `github-actions-nls` muss widerrufen und neu erzeugt werden: Die Credentials wurden im Chat sichtbar gemacht und werden daher nicht verwendet. Der manuelle Server-Workflow bleibt bis dahin aus.
- DMARC/DKIM erst nach Abstimmung mit dem Mail-Anbieter.
- Rechtliche Angaben: New Life Solution ist in Gründung; eine juristische Person existiert derzeit nicht. Registereintrag, USt-IdNr., weitere Standorte und AGB folgen erst nach Gründung/Freigabe.
- Kontaktformular später auf echten Maildienst umstellen (Details unten); aktuell bewusst nur `mailto`, weil kein Provider und keine Zugangsdaten freigegeben sind.

## Sicherheitsentscheidungen

- Kein Self-Hosted Runner auf `vhnls`: Workflow-Code würde sonst auf dem Produktionsserver ausführen.
- GitHub-hosted Runner + Tailscale OAuth Client mit kurzlebigem/ephemeralem CI-Node.
- OAuth-Client `github-actions-nls`, Scopes `Devices Core Write` und `Keys Auth Keys Write`, Tag `tag:ci` in beiden Tag-Feldern.
- ACL (grants-Syntax):
  ```json
  {"src": ["tag:ci"], "dst": ["100.107.167.44"], "ip": ["tcp:22"]}
  ```
- SSH-Deploy-Key ist auf Tailnet-IPs und ohne PTY/Forwarding beschränkt.
- Kein eingehender Traffic zu `vhnls` nötig; `cloudflared` baut nur ausgehend auf.
- Token niemals in Chat, Repo, Logs oder Doku schreiben.

## Server-Konfiguration

`/home/admindominik/nls_website/docker-compose.yml`, Service `cloudflared`:

```yaml
  cloudflared:
    image: cloudflare/cloudflared:latest
    container_name: nls-cloudflared
    network_mode: host
    restart: unless-stopped
    user: "1001:1001"
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    read_only: true
    tmpfs:
      - /tmp
    command: tunnel --no-autoupdate run
    env_file:
      - ./cloudflared/token.env
```

`/home/admindominik/nls_website/cloudflared/token.env` enthält genau eine Zeile:

```text
TUNNEL_TOKEN=<token>
```

Nach Token-Änderungen nie nur `docker compose restart` verwenden — `env_file`-Werte werden dabei nicht übernommen. Stattdessen:

```bash
cd /home/admindominik/nls_website
docker compose up -d --force-recreate cloudflared
docker compose logs --tail=30 cloudflared
```

## Offene Schritte für den User

### 1. Tailscale-OAuth neu erzeugen

1. Tailscale → **Settings → Trust Credentials** → Client `github-actions-nls` löschen/widerrufen.
2. Neu anlegen mit `Devices Core Write`, `Keys Auth Keys Write` und `tag:ci` in beiden Tag-Feldern.
3. Client ID und Secret nur lokal speichern, nicht im Chat posten.
4. Danach Bescheid geben: Ich setze die Secrets neu und starte den manuellen Server-Workflow.

### 2. DMARC/DKIM

Später mit dem Mail-Anbieter abstimmen. Aktuell sind SPF, MX und `MS=ms35791483` aktiv.

### 3. Kontaktformular auf Maildienst umstellen

Aktuell öffnet `Senden` auf `/kontakt` nur das lokale Mailprogramm mit Empfänger, Betreff und Nachricht. Für automatischen Versand braucht es einen serverseitigen Endpunkt; der Dienst ist noch nicht festgelegt.

Voraussetzungen vor der Umstellung:

- Provider/Dienst festlegen: SMTP-Relay oder HTTP-API, keine Auswahl ohne Freigabe.
- Zugangsdaten/API-Key ausschließlich serverseitig auf `vhnls` ablegen, nie in Repo, Chat, Logs oder Doku.
- Technische Absenderadresse und Endpoint klären; DMARC/DKIM vor Produktivbetrieb abschließen.
- Spam-/Missbrauchsschutz und Rate-Limit einplanen.
- Datenschutzerklärung anpassen: Empfänger, Auftragsverarbeiter, Drittlandtransfer mit SCCs/DPF, Speicherdauer.
- Caddy/Cloudflare-Route für den Endpunkt ergänzen und den Versand mit einer echten Testmail prüfen.

## Fortsetzung durch den Assistenten

1. `tailscale status` und `ssh admindominik@vhnls` prüfen.
2. Auf dem Server prüfen:
   ```bash
   docker compose -f /home/admindominik/nls_website/docker-compose.yml ps
   docker compose -f /home/admindominik/nls_website/docker-compose.yml logs --tail=30 cloudflared
   curl -sSI http://127.0.0.1:8080/
   ```
3. Nach OAuth-Rotation Secrets setzen und Server-Workflow manuell starten:
   ```bash
   gh workflow run deploy-server.yml --repo DMoame/nls_website
   ```
4. Final verifizieren:
   ```bash
   curl -sSI https://newlifesolution.eu/
   curl -sSI -L https://www.newlifesolution.eu/
   curl -sSI -L https://newlifesolution.org/
   curl -sSI -L https://newlifesolution.de/
   curl -sSI -L https://newlifesolution.at/
   curl -sSI https://dmoame.github.io/nls_website/
   ```
5. Nach Freigabe eines Maildienstes: Endpunkt auf `vhnls` einrichten, Secrets setzen, Datenschutzerklärung anpassen und echten Testversand prüfen.
