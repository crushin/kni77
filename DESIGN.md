# KNI77 – Designfestlegung

Stand 23.12.2026, Grundlage: Bauanleitung v2 und Design Refinement (Runde 3) von Daniel. Maßgeblich sind die Formeln in `styles.css`.

## Gestaltung
- Papier `#F7F6F3`, Graphit `#141414`, Fließtext `#3C3A35`, Beschriftungen `#55524C`. Farbe kommt sonst nur aus den Projekten.
- Einziger Akzent ist Orange `#E2572B`: im mittleren der sieben rechten Striche des Linienzeichens, am Schlusspunkt großer Zeilen (Claim, Titel der Unterseiten, Kontaktsatz) und in den Zeichnungen der Handschrift-Seite. Nicht bei Links, Zahlen oder Zwischentiteln.
- Alle Trennlinien und Rahmen 1 px `#C8C5BD`. Nur Links haben eine dunkle Linie.
- Schrift Manrope, lokal gehostet, drei Gewichte: 300 für große Zeilen, 400 für Text, 450 für Navigation, Bereichstitel, Untertitel und Links. Alle Größen stehen als Variablen (`--fs-…`) am Anfang von `styles.css`.
- Drei nummerierte Bereiche: 01 Projekte, 02 Studio, 03 Kontakt. Die Navigation hat keine Nummern. Vor jeder Trennlinie steht `--chapter`, nach jedem Bereichstitel `--below-rule`.
- Projekte: Rahmen immer links (39 %), Text immer rechts auf einer Achse, mobil Bild über Text. Die langen Projekttexte stehen nur auf den Projektseiten.
- Das Mosaik schließt die Projekte ohne eigenen Titel ab.
- Die Handschrift hat keinen Abschnitt auf der Startseite mehr, `/handschrift` bleibt erreichbar.
- Inhalt höchstens 1100 px breit, Rand `clamp(20px, 5.5vw, 90px)`, Umbruch bei 850 px.
- Mosaik mit gedämpfter Farbe, ab 850 px als Streifen aus 10 × 3 Kacheln, mobil 5 × 6. Volle Farbe bei Hover, Fokus und in der Vergrößerung.
- Im Studiotext steht der Satz „Mit KNI77 habe ich einen Ort geschaffen …“ größer und in 300, die anderen Absätze normal.
- Porträt freigestellt direkt auf dem Seitenhintergrund, ohne Kasten.
- Keine Schatten, keine runden Karten, keine Endlosschleifen.

## Marke
- Wortmarke KNI77 als Pfade (`img/start/wortmarke.svg`) in Kopf und Fuß.
- Das Linienzeichen steht im Einstieg, mobil mittig über dem Claim, am Desktop rechts. Seine Bedeutung wird auf der Seite nicht erklärt.

## Bewegung
- Eine Kurve für alles: `cubic-bezier(.22, 1, .36, 1)`.
- Das Linienzeichen zeichnet sich einmal (rund 1060 ms). Jede Gruppe blendet einmal ein: Bilder 650 ms, Text 500 ms mit 10 px Weg. Rahmen und Linien stehen still.
- Die Großansicht des Mosaiks öffnet erst, wenn das Bild dekodiert ist.
- Bei „Bewegung reduzieren“ ist alles aus. Ohne JavaScript bleiben alle Inhalte und Links nutzbar.

## Regeln
- Texte der Startseite sind freigegeben und werden wörtlich verwendet.
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
