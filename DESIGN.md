# KNI77 – Designfestlegung

Stand 27.12.2026, reduzierte Fassung des Studio-Looks (Daniel: „noch viel reduzierter“, „mehr in Richtung Schweizer Architektur“). Maßgeblich ist `styles.css`.

## Grundsätze
- Schrift, Raster und Weißraum tragen die Seite. Keine Karten, Buttons, Grafiken, Versalien, Rundungen oder Schatten.
- Manrope, lokal gehostet, in zwei Größen: Titel 28 px (mobil 24), alles andere 16. Nur Navigation und Fuß sind mobil etwas kleiner.
- Rangfolge entsteht durch Schwarz und Grau, Hervorhebung nur durch 500.
- Papier `#F7F6F3`, Tinte `#141414`, Grau `#6B6860`, Linien `#DEDCD6`.
- Einziger Akzent ist Orange `#E2572B`: das kleine Quadrat über dem Titel und das Überfahren von Links.

## Aufbau
- Ab 1000 px zwei gleich breite Spalten mit einer Linie dazwischen. Links steht die Wortmarke oben und der Titel unten, beide fest. Rechts laufen Navigation und Kapitel auf einer Achse. Darunter eine Spalte, die Navigation bleibt oben stehen.
- Alle Seiten nutzen denselben Rahmen. Unterseiten haben links den eigenen Titel und den Weg zurück.
- Startseite: Projekte als Verzeichnis ohne Bilder (Name, Stichwort), dann Leistungen, Handschrift, Studio, Kontakt. Bilder stehen auf den Projektseiten und auf `/handschrift`.
- Linien nur in der Mitte, im Verzeichnis und mobil an der Navigation. Links im Text sind unterstrichen.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.
- `/dos` ist eine eigenständige Extraseite mit eigenem Look.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`).
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
