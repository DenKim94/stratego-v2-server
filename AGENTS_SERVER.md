---
Gilt für den Agenten, der **ausschließlich die Backend-Seite (`server/`)** bearbeitet.
---
## StrategoWeb-V2 (Server)
Repository: https://github.com/DenKim94/stratego-v2-server.git

## Anforderungen
Verbindlich ist der Wortlaut in `/PRJ_StrategoWeb_V2/AGENTS.md`. Die Tabelle nennt den Anteil des Servers je Anforderung.

| ID | Anteil des Servers |
|---|---|
| FA-01 | Sitzung ohne Registrierung anlegen |
| FA-02 | Länge (2 bis 20 Zeichen) und Leerzeichen am Rand serverseitig behandeln |
| FA-03 | Ungültige und bereits verwendete Namen mit Fehlercode ablehnen |
| FA-04 | Spieler-ID, Rolle und Zugriffstoken vergeben |
| FA-06 | Farbe, Zeitlimit und Gegnername prüfen und speichern |
| FA-07 | Farbe und Zeitlimit für Spieler 2 aus den Angaben von Spieler 1 ableiten |
| FA-08 | Gegner über exakten Namen, Rolle und Onlinestatus finden |
| FA-09 | Fehlercode senden, Sitzung bleibt bestehen |
| FA-10 | Partie anlegen, sobald beide verbunden sind; Verbindungsstatus senden |
| FA-11 | Sitzung beenden, Name wird wieder frei |
| FA-12 | Partien vollständig voneinander trennen |
| FA-13 | Spielfeld und Seen als Regel abbilden |
| FA-14 | Einheitliche Koordinaten; Spieler 1 stellt in den Reihen 7-10 auf, Spieler 2 in 1-4 |
| FA-15 | Figurensatz mit Wert und Anzahl definieren |
| FA-16 | Typ und Wert nur für eigene Figuren senden |
| FA-17 | Sicht je Spieler erzeugen: verdeckte Figuren nur mit zufälliger ID und Farbe |
| FA-18 | Aufstellung prüfen: 40 Figuren, Anzahl je Typ, eigene Reihen, keine Doppelbelegung |
| FA-21 | Aufstellung nach "Bereit" sperren |
| FA-22 | Status des Gegners senden, nicht seine Aufstellung |
| FA-23 | Spielstart auslösen; wer zuerst bereit war, beginnt |
| FA-24 | Reihenfolge durchsetzen, fremde Züge mit Fehlercode ablehnen |
| FA-25 | Zugregel für ein Feld prüfen |
| FA-26 | Zugregel des Scouts prüfen (keine Figuren, aber Seen überspringen) |
| FA-27 | Züge mit Bomb und Flag ablehnen |
| FA-28 | Bei ungültigem Zug bleiben Spielstand und Runde unverändert |
| FA-29 | Erlaubte Zielfelder und letzten Zug mitsenden |
| FA-31 | Verbindlichen Spielstand führen, jeden Zug prüfen |
| FA-32 | Duell auslösen, beide Figuren aufdecken; Dauer per Umgebungsvariable (5 bis 10 s) |
| FA-33 | Duell nach Wert entscheiden, Gleichstand behandeln |
| FA-34 | Sonderfälle Miner/Bomb, Spy/Marshal und Flag |
| FA-35 | Positionen nach dem Duell setzen |
| FA-36 | Aktionen im Duell ablehnen, Zug-Timer anhalten |
| FA-37 | Überlebende Figur nach dem Duell wieder verdecken |
| FA-38 | Listen der geschlagenen Figuren beider Seiten führen |
| FA-39 | Zug-Timer führen, Restzeit senden |
| FA-40 | Bei Zeitablauf Niederlage auslösen, auch ohne Verbindung |
| FA-41 | Pausen zählen (höchstens zwei je Spieler), Restzeit einfrieren |
| FA-42 | Fortsetzen nur durch den Auslöser; automatisch nach 10 Minuten; Verlassen sperren |
| FA-43 | Alle Endbedingungen prüfen, einschließlich Aufstellungs-Timeout |
| FA-44 | Ergebnis und Grund an beide senden, weitere Züge ablehnen |
| FA-47 | Sitzung nach dem Verlassen beenden |
| FA-48 | Partie bei Verbindungsabbruch behalten, nach Wiederverbinden vollständige Sicht senden |
| FA-49 | Fehlercodes ohne interne Details; Startkennung zum Erkennen eines Neustarts senden |
| FA-50 | Abgelaufene Sitzungen und beendete Partien regelmäßig löschen |
| FA-53 | Fehlercodes und strukturierte Daten statt Texte senden, die Texte für Deutsch und Englisch liegen im Client; die Sprachauswahl wird nicht an den Server übertragen |
| FA-55 | Gleichzeitige Partien begrenzen (Default 100, per Umgebungsvariable), darüber mit Fehlercode ablehnen |

## Meilensteine
Ein Meilenstein ist abgeschlossen, wenn die Abnahme erfüllt ist, alle Tests bestehen und der Handoff aktualisiert ist. Der Status steht im Handoff.

### S1 Projektgerüst
- **Ergebnis:** TypeScript, Express, Logging, Prüfung der Umgebungsvariablen, Health-Check, Dockerfile, Linting und Tests
- **Anforderungen:** Grundlage, keine eigene Anforderung
- **Abnahme:** Server startet lokal und im Container; fehlende oder ungültige Umgebungsvariablen verhindern den Start
- **Voraussetzung:** keine

### S2 Schnittstellenvertrag
- **Ergebnis:** Zod-Schemas für alle Nachrichten, Fehlercodes und Startkennung; daraus erzeugte `stratego-api.json`
- **Anforderungen:** FA-53
- **Abnahme:** Vertrag wird per Skript erzeugt; ein Test meldet Abweichungen zwischen Schemas und Datei
- **Voraussetzung:** S1

### S3 Spielregeln
- **Ergebnis:** Spielfeld, Figuren, Zugregeln, Duelle und Endbedingungen als reine Funktionen
- **Anforderungen:** FA-13, FA-14, FA-15, FA-18, FA-25, FA-26, FA-27, FA-28, FA-33, FA-34, FA-35
- **Abnahme:** Unit-Tests für jede Regel und jeden Sonderfall, einschließlich der Fehler des Altsystems
- **Voraussetzung:** S1

### S4 Spielablauf
- **Ergebnis:** Zustandsautomat mit Aufstellung, Zug, Duell, Pause und Ende sowie allen Zeitlimits
- **Anforderungen:** FA-21, FA-23, FA-24, FA-32, FA-36, FA-39, FA-40, FA-41, FA-42, FA-43
- **Abnahme:** Komplette Partien laufen im Test mit simulierter Uhr, jede Endbedingung ist abgedeckt
- **Voraussetzung:** S3

### S5 Sitzungen und Gegnersuche
- **Ergebnis:** Sitzung anlegen und beenden, Gegner finden, Warteraum
- **Anforderungen:** FA-01, FA-02, FA-03, FA-04, FA-06, FA-07, FA-08, FA-09, FA-10, FA-11, FA-12, FA-55
- **Abnahme:** Zwei Testclients finden sich; mehrere Paare laufen gleichzeitig ohne gegenseitigen Einfluss; bei erreichter Grenze wird keine weitere Partie angelegt
- **Voraussetzung:** S2

### S6 Partie in Echtzeit
- **Ergebnis:** Socket.IO-Ereignisse, Sicht je Spieler, Ergebnis und Verlassen
- **Anforderungen:** FA-16, FA-17, FA-22, FA-29, FA-31, FA-37, FA-38, FA-44, FA-47
- **Abnahme:** Zwei Testclients spielen eine Partie zu Ende; ein Test prüft, dass keine Nachricht verdeckte Ränge enthält
- **Voraussetzung:** S4, S5

### S7 Robustheit und Sicherheit
- **Ergebnis:** Wiederverbinden, Aufräumen, Begrenzung der Anfragen, Prüfung der Herkunft
- **Anforderungen:** FA-48, FA-49, FA-50
- **Abnahme:** Tests für Verbindungsabbruch in jeder Phase, Neustart und ungültige Nachrichten
- **Voraussetzung:** S6

### S8 Deployment
- **Ergebnis:** Compose-Eintrag mit Speichergrenze (`mem_limit: 256m`, Node mit `--max-old-space-size=160`), nginx-Konfiguration mit WebSocket-Headern, Betrieb auf dem Raspberry Pi
- **Anforderungen:** Grundlage, keine eigene Anforderung
- **Abnahme:** Partie über die öffentliche Adresse spielbar; Verbindung bleibt länger als 2 Minuten ohne Spielaktion bestehen; `docker stats` zeigt die Grenze von 256 MiB; der Speicherbedarf bei 100 Partien ist auf dem Raspberry Pi gemessen und liegt darunter
- **Voraussetzung:** S7
