# Context Handoff – Stratego-Web (Server)

> Übergabedokument für den Server-Agenten.
> Spezifische Regeln und Anforderungen: `AGENTS_SERVER.md`. Gesamtspezifikation: `/PRJ_StrategoWeb_V2/AGENTS.md`.
> Stand: 29.12.2026
---

## 1. Kontext und Techstack
Siehe Abschnitte "Architektur" und "Techstack" in `/PRJ_StrategoWeb_V2/AGENTS.md`.

## 2. Entscheidungen (server)
- Der Server führt den verbindlichen Spielstand im Arbeitsspeicher. Ein Neustart beendet laufende Partien (O-12).
- Spieler 1 stellt in den Reihen 7-10 auf, Spieler 2 in den Reihen 1-4 (O-2, Designvorlage).
- Höchstens 100 gleichzeitige Partien (FA-55), Container mit 256 MB. Grundlage ist eine Messung mit einem einfachen Prototyp auf dem Mac: 92 MB im Leerlauf, 133 MB bei 100 und 205 MB bei 250 Partien. Die Werte sind in S8 auf dem Raspberry Pi zu prüfen.

## 3. Schnittstelle zum Frontend (Schnittstellenbeschreibung)
Geplanter Stand, verbindlich wird er mit S2:
- Anmeldung per HTTP, danach läuft alles über Socket.IO. Der Client weist sich mit dem Zugriffstoken aus.
- Der Server sendet je Spieler die vollständige Sicht mit Versionsnummer, der Client sendet nur Absichten.
- Fehler werden als Codes übertragen, die Texte für Deutsch und Englisch liegen im Client. Auch Spielende-Gründe und der letzte Zug werden als Codes bzw. strukturierte Daten gesendet, nicht als fertiger Text.
- Die Sprachauswahl (FA-53) ist reiner Oberflächenzustand im Client. Sie wird nicht übertragen, der Vertrag enthält dafür kein Feld.
- Der Server erzeugt bei jedem Start eine neue Kennung und sendet sie beim Verbinden. Weicht sie von der gespeicherten ab, zeigt der Client den Hinweis zum Serverneustart (FA-49).

## 4. Meilensteine
Inhalt und Abnahme: `AGENTS_SERVER.md`.

| ID | Meilenstein | Voraussetzung | Status |
|---|---|---|---|
| S1 | Projektgerüst | - | in Arbeit |
| S2 | Schnittstellenvertrag | S1 | offen |
| S3 | Spielregeln | S1 | offen |
| S4 | Spielablauf | S3 | offen |
| S5 | Sitzungen und Gegnersuche | S2 | offen |
| S6 | Partie in Echtzeit | S4, S5 | offen |
| S7 | Robustheit und Sicherheit | S6 | offen |
| S8 | Deployment | S7 | offen |

Reihenfolge über beide Seiten: S1 und C1 können parallel starten. S2 ist Voraussetzung für C2 und sollte daher früh fertig sein. Danach arbeitet der Client gegen einen simulierten Server, bis die passenden Server-Meilensteine vorliegen.

## 5. Code-Zustand
- Projektgerüst vorhanden: Pakete, TypeScript, ESLint, Vitest, Ordnerstruktur und README. Typprüfung, Linting, Testlauf (noch ohne Tests), Build und Start sind geprüft.
- `src/index.ts` startet Express ohne Routen. Die Schichten `domain`, `application` und `interface` sind leer.
- Entwicklung ohne Zusatzpaket: Node 26 führt TypeScript direkt aus. Relative Importe daher mit Endung `.ts` schreiben, der Build ersetzt sie durch `.js`.
- Repository initialisiert, Arbeitsbranch `dev_server` auf Basis von `origin/main`.

## 6. Nächste Schritte
- S1 abschließen: Umgebungsvariablen beim Start prüfen, Health-Check, Dockerfile, erste Tests. Danach S2, weil der Client darauf aufbaut.
- Vor dem Deployment (S8): WebSocket-Header im Stratego-Block der `deployment/nginx.conf` und Speichergrenze in der `deployment/docker-compose.yml` ergänzen.

## 7. Weitere Anweisungen
- Repo-Wurzel `server/`, Branches `dev_xxx`; nichts nach `main` ohne ausdrückliche Anweisung; Commits nur auf Aufforderung.
- `.env` nie einchecken; keine realen Personennamen in Code, Tests oder Doku.
- Nach jedem Paket: visuelle Prüfung, dieser Handoff (Vorfassung ins Archiv), `AGENTS_SERVER.md` und `/PRJ_StrategoWeb_V2/CONTEXT_HANDOFF_SERVER.md` nachziehen. Über 500 Zeilen: kürzen (Vorfassung ins Archiv).
