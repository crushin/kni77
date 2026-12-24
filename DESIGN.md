# KNI77 – Designfestlegung

Stand 24.12.2026, schlichte Fassung nach Daniels Vorgaben: so reduziert wie möglich, Schweizer Architektur mit einem Touch Kalifornien. Maßgeblich ist `styles.css`.

## Grundsätze
- Nur Schrift, Fläche und feine Linien. Keine Grafiken im Einstieg, keine Nummern, keine Versalien.
- Schrift Mona Sans, lokal gehostet. Große Zeilen breit (125 %) und kräftig (600), Text normal (400, 500), vier Größen (`--fs-…`). Die Schriftwahl ist noch offen.
- Papier `#F7F6F3`, Karton `#ECEAE4`, Graphit `#141414`, Text `#55524C`, Linien `#D9D6CF`.
- Einziges Schmuckelement ist der Punkt: ein oranges Quadrat `#E2572B` hinter großen Zeilen und beim Überfahren in der Ecke des Bildrahmens.
- Drei gleich breite Spalten, höchstens 1100 px. Alles beginnt auf einer dieser drei Achsen, Umbruch bei 850 px.

## Bausteine
- Projekte: eine Zeile je Projekt mit kleinem Bild (240 px, mobil 112 px), Name, darunter ein Satz in höchstens zwei Zeilen, rechts „Entdecken“. Die ganze Zeile ist der Link.
- Bildrahmen: Passepartout aus Karton, ohne Linie.
- Das Mosaik steht auf `/handschrift`. Es hat gedämpfte Farben, die Großansicht öffnet erst, wenn das Bild dekodiert ist.
- Bewegung: Gruppen blenden einmal ein, sonst nur Farbwechsel. Bei „Bewegung reduzieren“ ist alles aus.

## Regeln
- Die Wortmarke bleibt als Pfad (`img/start/wortmarke.svg`) in Kopf und Fuß.
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
