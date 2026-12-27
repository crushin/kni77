# KNI77 – Designfestlegung

Stand 27.12.2026, nach der Übersicht von studio.kni77.de (Referenz von Daniel). Maßgeblich ist `styles.css`.

## Grundsätze
- Manrope, lokal gehostet. Titel dünn (300) bis 72 px, Unterseiten bis 56 px. Projektname 32, Aussagen 26, Zeilentitel 18, Text 15 bis 16, Beschriftung 13 in gesperrten Versalien.
- Papier `#F7F6F3`, Fläche `#FFFFFF`, Tinte `#141414`, Text `#55524B`, Beschriftung `#706D66`, Linien `#DEDCD6`.
- Akzent ist Orange `#E2572B`: Quadrat über dem Titel, Strich unter dem aktiven Punkt der Navigation, Überfahren. Grün `#2F7D4F` nur für den Status „Online“.
- Keine Rundungen, keine Schatten, keine Schmuckgrafiken.

## Bausteine
- Kopf: Wortmarke, nummerierte Navigation, Mailadresse, Linie darunter. Unter 1000 px ohne Nummern und Mail, unter 600 px ohne Leistungen.
- Titel links, kurze Angabe rechts unten auf gleicher Höhe.
- Kapitel: Beschriftung und Link links (260 px), Inhalt rechts, getrennt durch Linien. Unter 1000 px untereinander.
- Zeilen (`.rows`): Nummer, Titel, Unterzeile, Pfeil. Standard für alle Inhalte. Ohne Ziel kein Pfeil.
- Karte (`.card`): links weiß mit Name, Text, Status und zwei Buttons, rechts Vorschau im Browserrahmen. Nur für Ovenlight und Fachformat.
- Buttons eckig, schwarz für den Hauptweg, umrandet für den zweiten.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.
- `/dos` ist eine eigenständige Extraseite mit eigenem Look.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`).
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
