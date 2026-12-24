# KNI77 – Designfestlegung

Stand 24.12.2026, schlichte Fassung nach Daniels Vorgaben: so reduziert wie möglich, Schweizer Architektur mit einem Touch Kalifornien. Maßgeblich ist `styles.css`.

## Grundsätze
- Nur Schrift und helle Flächen auf warmem Off-White. Keine Grafiken im Einstieg, keine Nummern, keine Versalien.
- Schrift Outfit (Daniels Wahl vom 24.12.2026), lokal gehostet. Große Zeilen 400, Text 300, Hervorhebungen 500, vier Größen (`--fs-…`).
- Papier `#F4F1EB`, Flächen weiß mit 10 px Radius und kaum sichtbarem Schatten (`--lift`), Graphit `#141414`, Text `#55524C`, Linien `#D9D6CF`.
- Einziges Schmuckelement ist der Punkt: ein oranges Quadrat `#E2572B` hinter großen Zeilen und beim Überfahren vor „Entdecken“.
- Höchstens 1100 px breit. Auf jeder Fläche beginnt der Text auf derselben Achse (`--axis`), Umbruch bei 850 px.

## Bausteine
- Projekte: eine Fläche je Projekt mit kleinem Bild (240 px, mobil 112 px), Name, darunter ein Satz in höchstens zwei Zeilen, rechts „Entdecken“. Die ganze Fläche ist der Link.
- Studio liegt auf einer weißen, Kontakt auf der einzigen dunklen Fläche. Der Einstieg bleibt direkt auf dem Papier. „Weitere Entwürfe“ ist eine Fläche wie die Projekte.
- Das Mosaik steht auf `/handschrift`. Es hat gedämpfte Farben, die Großansicht öffnet erst, wenn das Bild dekodiert ist.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`) in Kopf und Fuß.
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
