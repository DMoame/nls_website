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
- Cloudflare-Tunnel `nls-vhnls`, ID `33d4d0ad-115c-42b6-b60a-69df92e6f257`, ist angelegt.
- Public Hostname `@ newlifesolution.eu` → `HTTP 127.0.0.1:8080` ist als Route hinterlegt.
- DNS: Tunnel-Records für `@` und `www`; MX und beide TXT-Records unverändert. `autodiscover` ist DNS only.
- Server `vhnls`: Caddy läuft als Container `nls-caddy` auf `127.0.0.1:8080`; `dist/` ist vorhanden. `www` wird in Caddy per 301 auf `https://newlifesolution.eu/` weitergeleitet.
- Deploy-Key: öffentlicher Teil liegt auf `vhnls` in `authorized_keys`; privater Teil als GitHub Secret `NLS_DEPLOY_KEY`.
- Repo ist öffentlich; Commit `60e40ec` ist gepusht, Pages-Deploy läuft erfolgreich.

### Noch offen

- Redirects `.org`, `.de`, `.at` → `https://newlifesolution.eu/` (301) bei Helloly. `www` läuft bereits über Caddy.
- Tailscale-OAuth-Client `github-actions-nls` mit Scope `Auth Keys: Write` und ACL-Eintrag fehlt.
- GitHub Secrets `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `CLOUDFLARE_TUNNEL_TOKEN` fehlen.
- `cloudflared`-Container ist vorbereitet, aber noch nicht gestartet (Domain liefert daher 530).
- Tailscale-OAuth-Client und die drei GitHub Secrets fehlen noch.

## Sicherheitsentscheidungen

- Kein Self-Hosted Runner auf `vhnls`: Workflow-Code würde sonst auf dem Produktionsserver ausführen.
- GitHub-hosted Runner + Tailscale OAuth Client mit kurzlebigem/ephemeralem CI-Node.
- OAuth-Client `github-actions-nls`, Scope `Auth Keys: Write`, Tag `tag:ci`.
- ACL:
  ```json
  {"action": "accept", "src": ["tag:ci"], "dst": ["vhnls:22"]}
  ```
- SSH-Deploy-Key ist auf Tailnet-IPs und ohne PTY/Forwarding beschränkt.
- Kein eingehender Traffic zu `vhnls` nötig; `cloudflared` baut nur ausgehend auf.
- Tunnel-Token niemals in Chat, Repo, Logs oder Doku schreiben.

## Offene Schritte für den User

### 1. Cloudflare-DNS

Erledigt: Tunnel-Records für `@` und `www`, MX/TXT unverändert, `autodiscover` DNS only.

### 2. Redirects

`www.newlifesolution.eu → https://newlifesolution.eu/` läuft über Caddy auf `vhnls`.

| Quelle | Ziel | Typ |
|---|---|---|
| `newlifesolution.org` | `https://newlifesolution.eu/` | 301 |
| `newlifesolution.de` | `https://newlifesolution.eu/` | 301 |
| `newlifesolution.at` | `https://newlifesolution.eu/` | 301 |

Direkt bei Helloly im DNS-Editor als URL-Weiterleitung setzen.

### 3. Tailscale

- OAuth-Client `github-actions-nls` mit `Auth Keys: Write` anlegen.
- ACL wie oben ergänzen.
- Aktives Profil auf diesem PC: `DMoame@github`.

### 4. Secrets setzen

Danach von diesem PC aus ausführen:

```bash
bash /tmp/opencode/nls_setup_secrets.sh
```

Das Skript fragt verdeckt nach:

1. `TS_OAUTH_CLIENT_ID`
2. `TS_OAUTH_SECRET`
3. `CLOUDFLARE_TUNNEL_TOKEN`

Es setzt die GitHub Secrets, schreibt den Tunnel-Token nach `/home/admindominik/nls_website/cloudflared/token.env` und startet den `cloudflared`-Container. Danach den lokalen Private-Key unter `/tmp/opencode/nls_deploy_key` löschen:

```bash
rm -f /tmp/opencode/nls_deploy_key /tmp/opencode/nls_deploy_key.pub
```

## Fortsetzung durch den Assistenten

1. `tailscale status` und `ssh admindominik@vhnls` prüfen.
2. Auf dem Server prüfen:
   ```bash
   cd /home/admindominik/nls_website
   docker compose ps
   docker compose logs --tail=30 cloudflared
   curl -sSI http://127.0.0.1:8080/
   ```
3. Repo ist öffentlich, Commit `60e40ec` ist gepusht; der Pages-Deploy-Lauf war erfolgreich.
4. GitHub Actions-Logs prüfen; der Server-Workflow wird nur manuell gestartet.
5. Verifikation:
   ```bash
   curl -sSI https://newlifesolution.eu/
   curl -sSI -L https://www.newlifesolution.eu/
   curl -sSI -L https://newlifesolution.org/
   curl -sSI -L https://newlifesolution.de/
   curl -sSI -L https://newlifesolution.at/
   curl -sSI https://dmoame.github.io/nls_website/
   ```

## Tailscale-Hinweise

- Aktives Profil: `dmoame.github` / `DMoame@github`.
- Profilwechsel:
  ```bash
  tailscale switch --list
  tailscale switch DMoame@github
  tailscale switch lasernova@github
  ```

## Fallback ohne Cloudflare

Nur wenn ausdrücklich gewünscht: A-Records der Domains auf die öffentliche Router-IP setzen, Port 80/443 an `vhnls` weiterleiten und Caddy direkt TLS mit Let’s Encrypt machen. Das würde den Origin öffentlich sichtbar machen und DDoS/Scans zulassen; aktuell **nicht** vorgesehen.

## Bekannte Kleinigkeiten

- Caddy meldet beim Start einen Format-Hinweis zur `Caddyfile`; funktional irrelevant.
- `npm run lint` nutzt `oxlint` und ist bei Erfolg still.
- Registereintrag/USt-IdNr. und die Angaben zum Schweizer Standort folgen nach Gründung.
