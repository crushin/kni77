# KNI77 – Designfestlegung

Stand 26.12.2026, Studio-Look nach dem Vorbild von studio.kni77.de (Daniels Vorgabe). Maßgeblich ist `styles.css`.

## Grundsätze
- Schrift und Linien auf hellem Papier. Keine Karten, keine Rundungen, keine Schatten, keine Verläufe.
- Schrift Manrope, lokal gehostet. Titel links 300, große Zeilen 400, Hervorhebungen 500. Kapitelnamen klein, gesperrt und in Versalien.
- Papier `#F7F6F3`, Tinte `#141414`, Text `#55524B`, Beschriftung `#706D66`, Linien `#DEDCD6`. Weiß nur für Bildrahmen und Zeichnungen.
- Einziger Akzent ist Orange `#E2572B`: Quadrat über dem Titel, Strich unter dem aktiven Kapitel, Überfahren mit der Maus.

## Aufbau
- Ab 1000 px zwei gleich breite Spalten mit einer Linie dazwischen. Links stehen Wortmarke, Titel und die drei Grundformen (Kreis, Quadrat, Dreieck) fest, rechts laufen die Kapitel unter der Navigation. Darunter eine Spalte, die Navigation bleibt oben stehen.
- Alle Seiten nutzen denselben Rahmen. Unterseiten haben links den eigenen Titel und den Weg zurück.
- Startseite: Projekte, Leistungen, Handschrift, Studio, Kontakt. Projekte als Zeilen mit kleinem Bild, die ganze Zeile ist der Link.
- Kontakt: ein schwarzer und ein umrandeter Button, beide eckig. Übrige Links sind unterstrichen.
- Das Mosaik steht auf `/handschrift`. Die Großansicht öffnet erst, wenn das Bild dekodiert ist.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.
- `/dos` ist eine eigenständige Extraseite mit eigenem Look.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`).
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
