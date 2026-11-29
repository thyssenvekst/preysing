# Website-Entwurf Relocation Preysing, Clemensstraße 43, München-Schwabing

Statische Website (HTML, CSS, wenig JavaScript ohne Bibliotheken), keine Cookies, kein Tracking, keine eingebundenen Dienste Dritter. Schriften und Bilder liegen lokal.
Ansehen: ZIP entpacken und `index.html` öffnen, oder im Ordner `python3 -m http.server` starten.
Erzeugt mit `python3 -I _werkzeuge/build.py` (Daten: `_werkzeuge/angebote.json`, `roh.json`, `bildnachweis.json`; Prüfung: `_werkzeuge/pruefe.py`).
**Nicht veröffentlicht.** Alle Seiten tragen `noindex, nofollow`, `robots.txt` sperrt alles.

## Gestaltung – „Ankommen, mit dem Blick einer Architektin“
- **Leitidee:** Die alte Startseite begrüßt mit „Willkommen – Welcome – Bienvenue“. Dieser Gruß ist jetzt der Einstieg: drei Zeilen in großer Serifenschrift mit Sprachkürzel, daneben die Clemensstraße, in der das Büro liegt.
- **Bemaßungslinie:** Die rote Linie aus dem Logo, mit Endstrichen wie auf einem Bauplan (Beatrice von Preysing ist Dipl.-Ing. Architektur). Einziges Schmuckelement.
- **Zwei Farbwelten für zwei Zielgruppen:** Föhnblau `#D7E3EB` = Wohnen in München (Zuzug, Suche), Nachtblau `#172030` = Eigentümer. Grund `#F4F4F1`, Ziegelrot `#9A3732` aus Logo und Objektsystem.
- **Schrift:** Instrument Serif (Überschriften, Kursiv für Betonung) und Instrument Sans (Text, Navigation), SIL OFL, lokal. Bewusst anders als H25 (Young Serif) und Finanz & Bau (Schibsted/Newsreader).
- **Startseite:** Gruß + Foto → zwei „Türen“ (Sie ziehen nach München / Sie besitzen eine Immobilie) → Wohnen in München mit den vier Suchauftrag-Schritten → aktuelle Angebote (ein großes Objekt + Register) → vier Viertel mit echten Zahlen aus der Referenzliste → Eigentümer (dunkel) → Beatrice von Preysing → Kontakt.
- **Bewegung:** nur der einmalige Auftakt (Gruß steigt auf, Foto öffnet sich, Linie zieht sich) und Hover-Rückmeldungen; bei „Bewegung reduzieren“ entfällt alles.

### Was aus den fünf Referenzen eingeflossen ist (alle fünf im Browser angesehen)
- **Luxury Presence (Portfolio):** namensgeführte Marke statt Maklerlogo-Kachel; „Neighborhoods“ als fester Baustein → Viertel-Abschnitt.
- **Sara Schwartz:** persönliche Präsentation mit Farbfläche neben dem Bild (dort Rosa, hier Föhnblau), „Communities“ als Fotoreihe der Viertel → vier Münchner Viertel.
- **M Real Estate:** helle, ruhige Innenraumfotografie; Grotesk mit kursiver Hervorhebung; Objektfakten als kleine beschriftete Spalten → Exposé-Hervorhebung mit Fläche / Zimmer / Preis.
- **Greenwood King:** strukturierte Objektsuche und Fotokacheln als Wegweiser → Suche im Live-Bestand, Register, zwei Türen statt drei Kacheln.
- **Bosley:** weit gesperrte Versalien als Rubriken, Rot als Linie, „Selling / Buying / Relocating with us“ → Rubrikzeilen mit Bemaßungslinie, Eigentümer-Pfade.
Nichts davon kopiert (keine Texte, Bilder, Codes).

## Startseite (Überarbeitung 28.11.2026)
Vollbild-Foto einer echten Altbauwohnung aus dem Bestand (Nr. 699) mit transparenter Kopfzeile, ruhige Überschrift in Source Serif 4 (SIL OFL, lokal), Suchleiste zum echten Objektsystem auf relo-muc.de, Schnellzugriffe 01–04. Erzeugt mit `_werkzeuge/startseite.py`. 
## Unterseiten (Überarbeitung 29.11.2026)
Eigenes Stylesheet `assets/css/seiten.css`, Aufbau in `_werkzeuge/seiten.py`. Durchgehend Source Serif 4 (500) + Instrument Sans, keine Kursivbetonungen, keine Brotkrumen, keine Zierlinie. Jeder Seitentyp hat einen eigenen Kopf: Fotoband mit Suchleiste (Angebote, Wohnen, Verkaufen, Kontakt mit Adresskarte), Farbfläche + Foto (Eigentümer, Vermieten, Unternehmen), Formular als Hauptsache neben Foto (Suchauftrag, Wertermittlung), Kennzahlen + Bildmosaik (Referenzen), Dokumentkopf (Selbstauskunft, Impressum, Datenschutz).
Neu: `wohnen-in-muenchen.html` (Suchablauf, vier Viertel mit Zahlen aus Referenzliste und aktuellen Angeboten, möblierte Angebote) und `eigentuemer.html` (Vermieten, Verkaufen, Wertermittlung, Referenz-Mosaik); beide als „Überblick“ im Menü. Referenzmuster: M Real Estate (Katalog mit Fakten-Tabelle), Greenwood King (Suchleiste, Filterreiter), Sara Schwartz (Viertel, Farbfläche neben Foto), Bosley (Eigentümer-Leistungen, Kennzahlen), Luxury Presence (Neighborhood-Seite, wechselnde Bildformate).

## Seiten (14)
Start, Aktuelle Angebote, Suchauftrag, Immobilie vermieten, Immobilie verkaufen, Wertermittlung, Referenzen, Unternehmen, Kontakt, Selbstauskunft (DE), Self-disclosure (EN), Impressum, Datenschutz, 404.

## Funktionen der alten Seite und wie sie erhalten sind
- **Immobiliensuche (FlowFact-Plugin):** Das Suchformular sendet wie bisher an `relo-muc.de/ff/immobilien/` (gleiche Felder: Objektart, Preis, Sortierung) und öffnet die echten Ergebnisse in neuem Fenster. Keine nachgebaute Fake-Suche.
- **Angebote:** 13 Objekte aus der Objektliste (Stand 28.11.2026), die dort weder im Titel als vermietet/verkauft markiert sind noch in der Referenzliste stehen. Originaltitel, Preise, Flächen, Zimmer, Titelbild; jedes verlinkt auf sein Original-Exposé (alle 13 Links geprüft, Status 200). Filter Miete / Möbliert / Kauf arbeitet nur mit diesen echten Daten.
- **Referenzen:** alle 123 Einträge der Referenzliste (112 vermietet, 11 verkauft) mit Bild, Typ, PLZ, Fläche, Zimmer, Kennung; Filter; Auswertung nach 41 Postleitzahlen.
- **Wertermittlung:** gleiches Formular mit denselben Feldnamen und Token, sendet an das bestehende Bewertungssystem `relo-muc.de/ff/immobilien-marktwertermittlung` (neues Fenster). Im Test nicht abgeschickt, um keine echte Bewertung auszulösen.
- **Suchauftrag:** alle Felder der alten Seite in den bisherigen vier Schritten (Wunschimmobilie, Budget, Wunschdatum, Kontakt); ergänzt um ein freiwilliges Feld „Weitere Wünsche“. Versand: bereitet eine E-Mail an info@relo-muc.de im eigenen Mailprogramm vor.
- **Kontaktformular:** gleiche Felder und beide Einwilligungen wie bisher, Versand per vorbereiteter E-Mail. Die Sicherheitsfrage entfällt (kein Serverversand).
- **Selbstauskunft DE/EN:** alle Felder der beiden PDFs als Online-Formular, das nur im Browser ausgefüllt und gedruckt bzw. als PDF gesichert wird – nichts wird übertragen (enthält IBAN, Einkommen). Die Original-PDFs liegen zum Download bei.
- **Sprachversionen:** Die alte Seite hat keine englische oder französische Fassung, nur den dreisprachigen Gruß und die englische Selbstauskunft. Beides ist erhalten; keine Übersetzungen erfunden.

## Offene Angaben – vor Veröffentlichung mit Frau von Preysing klären
1. **Telefonnummer:** Kontaktseite, Fußzeile und Wertermittlung nennen +49 89 123 068 41, das Impressum +49 89 23 51 57 11. Der Entwurf verwendet überall die Nummer der Kontaktseite, auch im Impressum. Bitte bestätigen.
2. **Selbstauskunft-PDFs veraltet:** Sie nennen alte Adressen (Hanfstaenglstr. 3 bzw. Orleansstr. 34) und die Impressums-Nummer. Neue PDFs mit Clemensstraße 43 nötig. Die Online-Formulare tragen bereits die aktuelle Anschrift.
3. **Verfügbarkeit der 13 Angebote:** Die Objektliste auf relo-muc.de enthält 91 Einträge, darunter viele vermittelte. Einige der 13 sind ältere Einträge (z. B. Nr. 539, 542, 578, 623, 625). Bitte prüfen, welche noch frei sind; für den Betrieb das FlowFact-Plugin anbinden oder die Liste per Skript neu erzeugen.
4. **Wertermittlungs-Token** (`e9fe5482…`) ist aus der alten Seite übernommen und war bei zwei Abrufen gleich. Ändert FlowFact ihn, muss er im Formular aktualisiert werden.
5. **Formularversand:** Die alten Formulare liefen über Elementor mit reCAPTCHA. Für echten Versand ohne Mailprogramm ein Formular-Backend beim Hoster anbinden.
6. **Porträt von Beatrice von Preysing** fehlt auf der alten Seite; ein Foto würde Start- und Unternehmensseite deutlich stärken (Platz vorhanden, derzeit Stadtfoto).
7. **Gründungsjahr / Jahre Erfahrung:** Die alte Seite zeigt Zähler „Jahre Erfahrung“, „vermarktete Immobilien“ mit dem Wert 0 (defekt). Nicht übernommen; echte Zahlen nachreichen.
8. **Stadtteil-Zuordnung auf der Startseite** (Bogenhausen = PLZ 81925/81927/81929, Nymphenburg = 80638/80639, Maxvorstadt & Schwabing = 80798/80799/80802, Isarvorstadt & Haidhausen = 80469/81667) stammt aus dem Entwurf; Zahlen aus der Referenzliste. Bitte bestätigen.
9. **Korrekturen am Original:** Tippfehler in Objekttiteln („Lichtdurflutete“, „Denkmalgeschütze“), Schrittnummer „2. Wir legen los“ → 3. Auf der Vermietungsseite ist der Satz zu „geplatzten Notarverträgen“ (gehört zum Verkauf) weggelassen.
10. **Wertermittlung „Aufzug/Garage“:** Die mittlere Option ist im Original unbeschriftet; hier „Weiß nicht“.
11. **Impressum:** § 5 DDG statt TMG; Erlaubnisbehörde wie bisher (KVR München). Rechtlich prüfen lassen. **Datenschutz:** neu für eine Seite ohne Cookies; Hosting-Anbieter fehlt (gelb markiert).
12. **ImmoScout24-Partner-Siegel** aus der alten Seite übernommen – bitte bestätigen, dass es noch gilt.
13. **Bildrechte:** Objekt- und Referenzfotos aus dem eigenen FlowFact-Bestand; zwei eigene München-Fotos (800 px, 2008/2010) auf „Unternehmen“; Stadtansichten von Wikimedia Commons (CC BY-SA / CC BY / CC0 / gemeinfrei), Nachweis im Impressum.
14. **Hinweis zum Auftrag:** Im Auftragstext stand an einer Stelle „Creative Direction für Albert Strauß Immobilien“ – offensichtlich aus einem anderen Auftrag übernommen. Der Entwurf ist durchgehend für Relocation Preysing.

## Prüfung (28.11.2026)
- 14 Seiten per Skript: alle internen Links, Bilder, `srcset`-Quellen und Anker vorhanden; je Seite genau eine `h1`; jedes Bild mit `alt`, `width`, `height`.
- Externe Links: 13 Exposés, OpenStreetMap, 10 Wikimedia-Seiten antworten mit 200; Live-Suche liefert echte Ergebnisse (z. B. Wohnung Miete: 66).
- Kein horizontales Scrollen auf allen 14 Seiten bei 320, 390, 768, 1024, 1280 px.
- Im Browser: Startseite 1440 und 390 px, Mobilmenü, Untermenüs (Desktop), Angebote-Filter, Referenzen-Filter (Verkauft = 11), Suchauftrag (Pflichtfelder je Schritt, vier Schritte, Abschluss), Kontaktformular (Fehler unter dem Feld, Fokus aufs erste Feld, Anliegen per `?anliegen=`), Wertermittlung, Selbstauskunft mobil, Schriften geladen, Konsole ohne Skriptfehler.
- Nicht automatisch getestet: das tatsächliche Öffnen des Mailprogramms, das Absenden an das FlowFact-Bewertungssystem, der Druckdialog.
