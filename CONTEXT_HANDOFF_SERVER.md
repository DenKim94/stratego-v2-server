# Context Handoff – Stratego-Web (Server)

> Übergabedokument für den Server-Agenten.
> Spezifische Regeln und Anforderungen: `AGENTS_SERVER.md`. Gesamtspezifikation: `/PRJ_StrategoWeb_V2/AGENTS.md`.
> Stand: 21.12.2026
---

## 1. Kontext und Techstack
Siehe Abschnitte "Architektur" und "Techstack" in `/PRJ_StrategoWeb_V2/AGENTS.md`.

## 2. Entscheidungen (server)
- Der Server führt den verbindlichen Spielstand im Arbeitsspeicher. Ein Neustart beendet laufende Partien (O-12).
- Spieler 1 stellt in den Reihen 7-10 auf, Spieler 2 in den Reihen 1-4 (O-2, Designvorlage).

## 3. Schnittstelle zum Frontend (Schnittstellenbeschreibung)
Geplanter Stand, verbindlich wird er mit S2:
- Anmeldung per HTTP, danach läuft alles über Socket.IO. Der Client weist sich mit dem Zugriffstoken aus.
- Der Server sendet je Spieler die vollständige Sicht mit Versionsnummer, der Client sendet nur Absichten.
- Fehler werden als Codes übertragen, die deutschen Texte liegen im Client.
- Der Server erzeugt bei jedem Start eine neue Kennung und sendet sie beim Verbinden. Weicht sie von der gespeicherten ab, zeigt der Client den Hinweis zum Serverneustart (FA-49).

## 4. Meilensteine
Inhalt und Abnahme: `AGENTS_SERVER.md`.

| ID | Meilenstein | Voraussetzung | Status |
|---|---|---|---|
| S1 | Projektgerüst | - | offen |
| S2 | Schnittstellenvertrag | S1 | offen |
| S3 | Spielregeln | S1 | offen |
| S4 | Spielablauf | S3 | offen |
| S5 | Sitzungen und Gegnersuche | S2 | offen |
| S6 | Partie in Echtzeit | S4, S5 | offen |
| S7 | Robustheit und Sicherheit | S6 | offen |
| S8 | Deployment | S7 | offen |

Reihenfolge über beide Seiten: S1 und C1 können parallel starten. S2 ist Voraussetzung für C2 und sollte daher früh fertig sein. Danach arbeitet der Client gegen einen simulierten Server, bis die passenden Server-Meilensteine vorliegen.

## 5. Code-Zustand
- Noch kein Code vorhanden.
- Repository initialisiert, Arbeitsbranch `dev_server` auf Basis von `origin/main`.

## 6. Nächste Schritte
- S1 umsetzen, danach S2, weil der Client darauf aufbaut.
- Vor dem Deployment (S8): WebSocket-Header im Stratego-Block der `deployment/nginx.conf` ergänzen.

## 7. Weitere Anweisungen
- Repo-Wurzel `server/`, Branches `dev_xxx`; nichts nach `main` ohne ausdrückliche Anweisung; Commits nur auf Aufforderung.
- `.env` nie einchecken; keine realen Personennamen in Code, Tests oder Doku.
- Nach jedem Paket: visuelle Prüfung, dieser Handoff (Vorfassung ins Archiv), `AGENTS_SERVER.md` und `/PRJ_StrategoWeb_V2/CONTEXT_HANDOFF_SERVER.md` nachziehen. Über 500 Zeilen: kürzen (Vorfassung ins Archiv).
