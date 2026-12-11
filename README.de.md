# Thread-Ansicht für X (inoffiziell)

[English](README.md)

Browser-Erweiterung für x.com, für Chrome und Firefox. Unter jeder Antwort, die selbst Antworten hat, erscheint ein Button
„▸ Antworten anzeigen (N)“. Ein Klick klappt **alle** Beiträge darunter als verschachtelten Baum auf
(Ebene für Ebene, bis zu 15 Abfragen pro Klick), statt dass man jede Antwort einzeln öffnen muss.
Jede Ebene lässt sich einzeln wieder einklappen. Tiefere Äste, die nicht mehr ins Budget passten,
behalten ihren eigenen Button.

> **Nicht mit X Corp. verbunden.** Dies ist ein unabhängiges, inoffizielles Projekt. „X“ ist eine Marke der X Corp.

## Funktionen

- **Threads aufklappen:** ein Button pro Antwort, funktioniert auch für beim Scrollen nachgeladene Antworten,
  aufgeklappte Threads bleiben beim Scrollen erhalten, nur 16 px Einrückung pro Ebene, damit auch tiefe Threads (9+ Ebenen) lesbar bleiben.
- **Aktionen in der Leseansicht:** Jeder eingeblendete Beitrag hat dieselbe Leiste wie bei X:
  **Antworten** (Eingabefeld direkt darunter) · **Reposten** (Menü: Reposten/rückgängig oder Zitieren) · **Gefällt mir** ·
  **Aufrufe** (Link zur Statistik) · **Lesezeichen** · **Teilen** (Link kopieren). Antworten und Zitate sind reiner Text –
  für Bilder, Umfragen oder Emojis den Beitrag über das Datum auf X öffnen. Name, @-Handle und Profilbild führen zum Profil.
- **Sieht aus und funktioniert wie X:** Eingeblendete Beiträge werden aus einer Kopie einer echten X-Antwort auf der Seite
  gebaut: gleiches Layout, gleiche Symbole, Emojis, Haken, relative Zeiten und Hover-Effekte. Jeder Beitrag hat X' Grok-Button
  („Diesen Post erläutern“, öffnet X' Grok-Seitenleiste) und X' ⋯-Menü (Folgen, Listen, Stummschalten, Unterhaltung stummschalten,
  Blockieren, Post-Aktivität, Einbetten, Melden, EU-Meldung, Kollektive Anmerkungen). Ein Klick öffnet den Beitrag, Links bleiben in X' App.
- **Profilkarte:** Fährt man in der Thread-Ansicht mit der Maus über einen Namen oder ein Profilbild, erscheint eine Karte
  im Aufbau von X' eigener Karte: Profilbild, Name, Verifizierungshaken, „Folgt Dir“, Bio, „Folge ich“ und „Follower“,
  „Gefolgt von …“ (Konten, denen du folgst), der Folgen-Button (Folgen, Ebenfalls folgen, Folge ich → Entfolgen mit Rückfrage,
  Ausstehend) und „Kurzprofil“, das wie X' eigener Button X' Grok-Seitenleiste mit dem @-Handle des Kontos öffnet.
- **Einstellungen** (Klick auf das Erweiterungssymbol, ggf. erst über das Puzzle-Symbol anheften). Beide wirken sofort:

  | Häkchen | Standard | Wirkung |
  |---|---|---|
  | Beim Öffnen eines Beitrags alle Antworten automatisch aufklappen | aus | Klappt beim Öffnen und Runterscrollen alles selbst auf, sichtbare Antworten zuerst. Höchstens 80 Abfragen pro Beitrag; stoppt, solange noch 50 von X' Abfragen für X selbst übrig sind. |
  | Mittelspalte verbreitern | an | Mittelspalte 1000 statt 600 px, Seitenleisten rücken nach außen. Nur bei Fenstern ab 1700 px Breite. |
  | Als „wahrscheinlich Spam“ ausgeblendete Antworten automatisch einblenden | an | Klickt X' Button „Wahrscheinlichen Spam anzeigen“ am Ende der Antworten selbst an (höchstens 10-mal pro Beitrag) und lädt solche Antworten auch in der Thread-Ansicht (höchstens 3 Zusatzseiten pro Antwort). Braucht zusätzliche Abfragen und hält die Reserve für X' Abfrage-Limit ein. |

## Sprachen

29 Sprachen: alle 24 EU-Amtssprachen (bg, cs, da, de, el, en, es, et, fi, fr, ga, hr, hu, it, lt, lv, mt, nl, pl, pt, ro, sk, sl, sv)
sowie Norwegisch, Ukrainisch, Russisch, Türkisch und Katalanisch. Die Texte auf x.com folgen der in X eingestellten Sprache,
das Popup folgt der Browsersprache, sonst Englisch. Alle Texte stehen in `i18n.js`, Name und Beschreibung der Erweiterung
in `_locales/` (Chrome kennt dort kein Irisch und Maltesisch; diese fallen auf Englisch zurück).
Die Übersetzungen wurden mit KI erstellt und nicht von Muttersprachlern geprüft – Korrekturen sind willkommen.

## Installieren

### Chrome

1. `x-thread-toggle-<version>.zip` aus dem [neuesten Release](../../releases/latest) herunterladen und entpacken (oder dieses Repository klonen).
2. In Chrome `chrome://extensions` öffnen.
3. Oben rechts den Schalter **Entwicklermodus** einschalten.
4. **Entpackte Erweiterung laden** klicken und den entpackten Ordner auswählen.
5. Offene x.com-Tabs einmal neu laden.

Funktioniert ebenso in anderen Chromium-Browsern wie Vivaldi, Brave oder Edge.

### Firefox (ab Version 142)

1. Das [neueste Release](../../releases/latest) in Firefox öffnen und `x-thread-toggle-<version>-firefox.xpi` anklicken.
2. Firefox fragt, ob github.com ein Add-on installieren darf: **Installation fortsetzen** klicken, dann **Hinzufügen**.
3. Offene x.com-Tabs einmal neu laden.

Lädt Firefox die Datei nur herunter: `about:addons` öffnen, auf das Zahnrad klicken, **Add-on aus Datei installieren…** wählen
und die Datei auswählen (oder die Datei in ein Firefox-Fenster ziehen).

Jedes Release enthält eine von Mozilla signierte Firefox-Datei. Zum Aktualisieren die Datei eines neueren Releases genauso
installieren, die Einstellungen bleiben erhalten. Versionen, die zusätzlich auf addons.mozilla.org gelistet sind, installiert
Firefox von selbst. Erscheint auf x.com nichts, in `about:addons` bei der Erweiterung den Reiter **Berechtigungen** prüfen.

### Pakete bauen

`./build.sh [git-ref]` baut beide Pakete aus einem Commit oder Tag (Standard: `HEAD`) nach `dist/`:
das Chrome-ZIP und ein Firefox-ZIP zum Signieren auf addons.mozilla.org. Der Code ist für beide gleich;
für Firefox ergänzt das Skript in `manifest.json` nur die Add-on-ID, die Mindestversion und die Angabe zur Datenerhebung.

### Firefox-Paket signieren (für Maintainer)

Firefox installiert nur signierte Add-ons dauerhaft. Mozilla signiert kostenlos; das Add-on bleibt ungelistet.

1. Zuerst testen: in Firefox `about:debugging` → **Dieser Firefox** → **Temporäres Add-on laden…** und
   `dist/firefox/manifest.json` auswählen. Mozilla nimmt jede Versionsnummer nur einmal an, Fehler also vor dem Hochladen beheben.
2. <https://addons.mozilla.org/en-US/developers/> öffnen und mit einem Mozilla-Konto anmelden.
3. **Submit a New Add-on** klicken (beim ersten Mal die Entwicklervereinbarung bestätigen).
4. **On your own** wählen und **Continue** klicken.
5. Unter **Select a file** die Datei `dist/x-thread-toggle-<version>-firefox.zip` hochladen und die Prüfung abwarten.
6. Bei der Frage nach dem Quellcode **No** wählen (der Code ist nicht minifiziert oder gebündelt).
7. Mozilla signiert die Datei und schickt eine E-Mail. Die signierte `.xpi` auf der Versionsseite herunterladen und
   als `x-thread-toggle-<version>-firefox.xpi` an das GitHub-Release hängen.

Die Schritte 2–7 gehen auch über die Kommandozeile: unter <https://addons.mozilla.org/en-US/developers/addon/api/key/>
API-Zugangsdaten anlegen, in `~/.config/x-thread-toggle/amo-api.env` eintragen
(`WEB_EXT_API_KEY=<JWT issuer>`, `WEB_EXT_API_SECRET=<JWT secret>`, `chmod 600`) und `./sign-firefox.sh` starten.
Das Skript lädt `dist/firefox` als ungelistete Version hoch, wartet auf die Signatur und speichert `dist/x-thread-toggle-<version>-firefox.xpi`.
`./sign-firefox.sh listed` reicht die Version stattdessen zur öffentlichen Listung auf addons.mozilla.org ein, mit Texten,
Kategorie, Lizenz und Hinweisen für die Prüfer aus `amo-metadata.json`; Mozilla prüft sie, bevor sie erscheint.

## Datenschutz

- Die Erweiterung läuft nur auf `https://x.com/*` und verlangt eine einzige Berechtigung: `storage`, für ihre drei Einstellungen
  (über `storage.sync` mit deinem Browserprofil synchronisiert). In Firefox erklärt sie, dass sie keine Daten erhebt.
- Sie schickt Anfragen **ausschließlich an X' eigene Server** (x.com und api.x.com), mit deiner bestehenden X-Anmeldung im
  Browser – genau wie X' eigene Web-App. X' eigenen Code liest sie vom Skript-Server von X (abs.twimg.com, meist aus dem
  Browser-Cache), um die Kennungen von X' Abfragen zu finden. Bilder kommen von X' eigenen Bildservern.
- Keine Statistik, kein Tracking, keine fremden Server. Nichts, was du liest oder schreibst, wird gespeichert oder anderswohin gesendet.

## Wie es funktioniert

X verteilt seit Dezember 2026 eine neue Web-App („x-web“). Die Erweiterung unterstützt die bisherige und die neue;
wo sie sich unterscheiden, beschreibt ein zweiter Satz die neue.

- **Lesen:** Die Erweiterung liest die `TweetDetail`-Anfrage mit, die X' Web-App beim Öffnen eines Beitrags schickt
  (Abfrage-ID, Feature-Flags, Sitzungs-Header), und wiederholt sie mit der ID einer Antwort, um deren Antworten zu laden.
  Die neue Web-App lädt Unterhaltungen auf X' Server, im Browser gibt es nichts mitzulesen: Die Erweiterung schickt dieselbe
  `TweetDetail`-Abfrage selbst, mit der Abfrage-ID aus X' Code und den Sitzungs-Headern, die die neue Web-App verwendet.
- **Schreiben** (Gefällt mir, Repost, Lesezeichen, Antworten): Dafür verlangt X den Header `x-client-transaction-id`. Die Erweiterung
  erzeugt ihn mit X' eigenem Generator aus dem Webpack-Bundle der Seite; Abfrage-IDs und Feature-Flags liest sie zur Laufzeit aus X' Haupt-Bundle.
  Die neue Web-App signiert diese Aktionen zusätzlich mit einem an dein Gerät gebundenen Schlüssel. Die Erweiterung übergibt
  Gefällt mir, Repost und Lesezeichen deshalb an die Anfrageverarbeitung der neuen Web-App, die die Signatur anhängt.
  Antworten, Zitieren und Folgen öffnen stattdessen X' eigene Ansicht des Beitrags bzw. Profils.
- **Profilkarte:** Wie X' eigene Karte lädt sie das Konto mit `UserByScreenName` und „Gefolgt von …“ mit
  `friends/following/list` nach (einmal pro Konto und Seitenaufruf). Folgen, Entfolgen und das Verwerfen einer Anfrage nutzen
  `friendships/create`, `friendships/destroy` und `friendships/cancel`, dieselben Schnittstellen wie X' Folgen-Button.
- **Abfrage-Limit:** X erlaubt 300 `TweetDetail`-Abfragen pro 15 Minuten. Die Automatik richtet sich nach dem Restwert, den X meldet,
  und lässt immer 50 für X selbst übrig.

## Grenzen

- Nur auf Beitragsseiten (`/…/status/…`), nicht in der Startseiten-Timeline.
- Ist X' Abfrage-Limit erreicht, erscheint „X-Limit erreicht“ – ein paar Minuten warten.
- „Bitte die Seite einmal neu laden (F5)“ heißt: X hat noch keine Anfrage geschickt, die sich mitlesen ließ.
- In X' neuer Web-App nutzen Beiträge in der Thread-Ansicht die einfache Darstellung (kein ⋯-Menü, kein Grok-Button),
  und X' Button „Wahrscheinlichen Spam anzeigen“ unter den Antworten wird nicht automatisch geklickt. Als wahrscheinlicher
  Spam zurückgehaltene Antworten erscheinen weiterhin in der Thread-Ansicht.
- Die Erweiterung hängt an X' internen Web-Schnittstellen. Ändert X sie, kann sie brechen; dann erscheinen Fehlermeldungen unter den Buttons.
- X' Nutzungsbedingungen schränken den Zugriff über nicht veröffentlichte Schnittstellen ein. Nutzung auf eigenes Risiko.

## Lizenz

[MIT](LICENSE)
