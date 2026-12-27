# KNI77 – Designfestlegung

Stand 27.12.2026, neue Struktur (Daniel: „nochmal ganz neu“, Navigation nach oben, kleiner Einstieg, Schweizer Architektur). Maßgeblich ist `styles.css`.

## Grundsätze
- Raster, Schrift und Weißraum tragen die Seite. Keine Karten, Buttons, Rundungen, Schatten oder Schmuckgrafiken.
- Manrope, lokal gehostet, in drei Größen: Beschriftung 13 (Versalien, gesperrt), Text 16, Zeile 34 (mobil 26) in 300. Navigation und Fuß 14 bis 15.
- Papier `#F7F6F3`, Tinte `#141414`, Text `#55524B`, Beschriftung `#706D66`, Linien `#DEDCD6`.
- Einziger Akzent ist Orange `#E2572B`: Quadrat über dem Titel, Strich unter dem aktiven Punkt der Navigation, Überfahren von Links.

## Aufbau
- Ab 900 px sitzt alles auf zwei Achsen: linker Rand und Mitte. Wortmarke, Titel und Kapitelnamen stehen am Rand, Navigation und Inhalt in der Mitte. Darunter eine Spalte.
- Navigation ganz oben neben der Wortmarke, sie läuft beim Scrollen mit weg. Unter 600 px ohne Leistungen.
- Startseite: Titel, vier gleich große Projektbilder im Raster 2 × 2, dann Leistungen, Studio, Kontakt, getrennt durch Linien. Die Handschrift ist vom Studio aus verlinkt.
- Unterseiten nutzen dasselbe Raster. Auf Projektseiten ist das erste Bild so breit wie die Seite, die übrigen stehen auf der Mittelachse.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.
- `/dos` ist eine eigenständige Extraseite mit eigenem Look.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`).
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
