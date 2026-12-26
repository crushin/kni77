# KNI77 – Designfestlegung

Stand 27.12.2026, reduzierte Fassung des Studio-Looks (Daniel: „noch viel reduzierter“, „mehr in Richtung Schweizer Architektur“). Maßgeblich ist `styles.css`.

## Grundsätze
- Schrift, Raster und Weißraum tragen die Seite. Keine Karten, Buttons, Grafiken, Versalien, Rundungen oder Schatten.
- Manrope, lokal gehostet, in zwei Größen: Titel 28 px (mobil 24), alles andere 16. Nur Navigation und Fuß sind mobil etwas kleiner.
- Rangfolge entsteht durch Schwarz und Grau, Hervorhebung nur durch 500.
- Papier `#F7F6F3`, Tinte `#141414`, Grau `#6B6860`, Linien `#DEDCD6`.
- Einziger Akzent ist Orange `#E2572B`: das kleine Quadrat über dem Titel und das Überfahren von Links.

## Aufbau
- Eine Spalte auf allen Geräten, höchstens 640 px breit und mittig. Wortmarke, Titel, Navigation, Kapitel und Fuß beginnen auf derselben Achse. Die Navigation bleibt beim Scrollen oben stehen.
- Alle Seiten nutzen denselben Rahmen. Unterseiten haben oben den eigenen Titel und den Weg zurück.
- Startseite: Projekte als Verzeichnis ohne Bilder (Name, Stichwort), dann Leistungen, Handschrift, Studio, Kontakt. Bilder stehen auf den Projektseiten und auf `/handschrift`.
- Linien nur an der Navigation und im Verzeichnis. Links im Text sind unterstrichen.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.
- `/dos` ist eine eigenständige Extraseite mit eigenem Look.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`).
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
