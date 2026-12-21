# StrategoWeb-V2 – Server

Spielserver für die Online-Version des Brettspiels Stratego. Die Weboberfläche liegt in einem eigenen Repository: [stratego-v2-client](https://github.com/DenKim94/stratego-v2-client).

> **Status:** Projektgerüst. Der Server startet, enthält aber noch keine Spiellogik und keine Routen. Die Meilensteine stehen in [AGENTS_SERVER.md](AGENTS_SERVER.md), der aktuelle Stand in [CONTEXT_HANDOFF_SERVER.md](CONTEXT_HANDOFF_SERVER.md).

## Ziel
Zwei Personen sollen online fair gegeneinander Stratego spielen können. Deshalb führt der Server das Spiel verbindlich: Er prüft jeden Zug, misst die Zeit und verrät keinem Spieler die verdeckten Figuren des Gegners.

## Funktion
Geplanter Umfang:
- Spieler über ihren Namen zusammenbringen, ohne Registrierung
- Aufstellung, Züge und Duelle nach den Spielregeln prüfen
- Zeitlimits, Pausen und Spielende steuern
- Jedem Spieler nur die Informationen senden, die er sehen darf
- Laufende Partien nach einem Verbindungsabbruch wiederherstellen
- Mehrere Partien gleichzeitig ausführen

Spielstände liegen nur im Arbeitsspeicher. Ein Neustart des Servers beendet laufende Partien.

## Techstack
| Bereich | Technologie |
|---|---|
| Laufzeit und Sprache | Node.js 26 LTS, TypeScript 6 |
| HTTP | Express 5, `cors`, `express-rate-limit` |
| Echtzeit | Socket.IO 4 |
| Validierung | Zod 4 |
| Logging | Pino 10 |
| Tests und Codequalität | Vitest 5, ESLint 10 |

## Start
Voraussetzung: Node.js 26 oder neuer.

```bash
npm install
cp .env.example .env
npm run dev
```

Der Server läuft danach unter `http://localhost:3002`. Anfragen beantwortet er derzeit mit 404, da noch keine Routen vorhanden sind.

| Umgebungsvariable | Bedeutung | Standard |
|---|---|---|
| `PORT` | Port des Servers | `3002` |

### Weitere Befehle
| Befehl | Zweck |
|---|---|
| `npm run build` | Übersetzt nach `dist/` |
| `npm start` | Startet die übersetzte Version |
| `npm test` | Führt die Tests aus |
| `npm run lint` | Prüft den Code mit ESLint |
| `npm run typecheck` | Prüft die Typen |

## Projektstruktur
```
src/
  domain/        Spielregeln, ohne Netzwerk und Uhr
  application/   Sitzungen, Partien und Timer
  interface/     HTTP-Routen und Socket.IO-Ereignisse
  index.ts       Einstiegspunkt
```

## Lizenz
[MIT](LICENSE)
