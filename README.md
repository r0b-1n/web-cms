# Firmen-Website — Payload CMS Website Builder

Block-basierter Website-Builder für das Marketing-Team, aufgebaut auf dem offiziellen
[Payload Website Template](https://github.com/payloadcms/payload/tree/main/templates/website)
(Baseline-Commit im Git-Verlauf: „pristine payload website template v3.85.1").

- **CMS/Backend:** Payload 3.85 (gepinnt), PostgreSQL
- **Frontend:** Next.js 16 (App Router), Tailwind v4, shadcn/ui
- **Sprachen:** Deutsch (Standard/Fallback), Englisch, Französisch — URL-Schema `/de/...`, `/en/...`, `/fr/...`
- **Redaktion:** siehe [docs/ANLEITUNG-REDAKTION.md](docs/ANLEITUNG-REDAKTION.md)

## Entwicklung (lokal)

Voraussetzungen: Node ≥ 20, lokale PostgreSQL-Instanz (kein Docker nötig).

```bash
cp .env.example .env   # DATABASE_URL + Secrets eintragen
npm install
npm run dev            # http://localhost:3000 (Admin: /admin)
```

Im Dev-Modus pusht Payload Schemaänderungen direkt in die DB (Drizzle push).
Formular-Mails werden ohne `SMTP_HOST` nur in die Konsole geloggt.

### Wichtige Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Dev-Server |
| `npm run build` / `npm start` | Produktions-Build / -Start |
| `npm run generate:types` | `payload-types.ts` nach Schema-Änderungen |
| `npm run generate:importmap` | Admin-Importmap nach Komponenten-Änderungen |
| `npm run lint` | ESLint |

## Architektur-Wegweiser

| Pfad | Inhalt |
|---|---|
| `src/design/tokens.ts` + `src/app/(frontend)/globals.css` | Design-Tokens (CI-Farben, Abstände) — das Relaunch-Design landet hier |
| `src/fields/blockSettings.ts` + `src/components/BlockWrapper/` | Geteilte „Design"-Controls aller Blöcke |
| `src/blocks/<Name>/` | Ein Block = `config.ts` (Felder) + `Component.tsx` (Rendering) |
| `src/blocks/RenderBlocks.tsx` | Block-Registry Frontend; Pages-Registry in `src/collections/Pages/index.ts` |
| `src/i18n/` | Locale-Definitionen, UI-Wörterbuch, `useLocale` |
| `src/proxy.ts` | Redirect `/` → `/de` (Next-16-Proxy-Konvention) |
| `src/globals/SiteSettings/` | Website-Einstellungen (Name, OG-Bild, Kontakt, Social) |

**Neuen Block anlegen:** Ordner unter `src/blocks/` (config + Component, `blockSettings` als letztes Feld,
deutsche Labels), registrieren in `Pages/index.ts` (blocks-Array) und `RenderBlocks.tsx` (Map),
dann `npm run generate:types`.

## Rollen

- `admin` — Entwicklung: alles, inkl. Benutzerverwaltung und Seed.
- `editor` — Marketing: alle Inhalte erstellen/bearbeiten/veröffentlichen, keine Benutzer-/Systemverwaltung.

Der erste registrierte Benutzer wird automatisch `admin`.

## DSGVO

**Technisch abgedeckt:** self-hosted (keine US-Cloud), Fonts lokal (next/font), eigenes Consent-System (`src/consent/` — gleichwertige Buttons, granular, Widerruf über Footer), Google Analytics lädt nur nach Einwilligung (Consent Mode v2, Defaults denied, `anonymize_ip`), Embeds als Zwei-Klick-Lösung (`src/blocks/Embed/Component.client.tsx`), Pflicht-Datenschutz-Checkbox unter Formularen, Impressum/Datenschutz-Links automatisch im Footer (Website-Einstellungen → Rechtliches).

**Organisatorisch noch zu erledigen (nicht Code):**
- Inhalte für Impressum + Datenschutzerklärung (Anwalt/Datenschutzbeauftragter); GA, Formulare, Embeds, Server-Logs dort beschreiben
- ⚠️ Formular-Einsendungen: keine Auto-Löschung aktiviert (bewusste Entscheidung) → manuelle Löschroutine etablieren und Frist in der Datenschutzerklärung nennen (Speicherbegrenzung Art. 5 (1) e DSGVO)
- AVV mit dem SMTP-Anbieter abschließen; Google-Analytics-Datenverarbeitungsbedingungen akzeptieren
- Caddy-Zugriffslogs: Aufbewahrung kurz halten bzw. IPs nicht loggen
- CustomHtml-Block: Richtlinie, dass darüber keine Tracking-Skripte am Consent vorbei eingebaut werden

## Produktion (eigener Server)

```bash
cp .env.example .env.production   # inkl. SMTP_* und POSTGRES_PASSWORD
docker compose up -d --build      # app + postgres:18 + caddy (TLS)
```

- Domain in `Caddyfile` eintragen.
- Medien liegen im Docker-Volume `media`, DB-Daten in `pgdata`.
- Backups: nächtlicher `pg_dump` + Sicherung des Media-Volumes (siehe Projektplan).
- Geplantes Veröffentlichen läuft über die eingebaute Job-Queue (`autoRun`, jede Minute) — kein externer Cron nötig.
