# KNI77 – Designfestlegung

Stand 23.12.2026, Grundlage: Bauanleitung v2, Design Refinement (Runde 3) und das Design-Review vom 23.12. Maßgeblich sind die Formeln in `styles.css`.

## Gestaltung
- Papier `#F7F6F3`, Graphit `#141414`, Fließtext `#3C3A35`, Beschriftungen `#55524C`. Farbe kommt sonst nur aus den Projekten.
- Einziger Akzent ist Orange `#E2572B`: der Schlusspunkt des Claims und der Titel der Unterseiten, dazu die Zeichnungen der Handschrift-Seite. Nicht bei Links, Zahlen, Projektnamen oder Zwischentiteln.
- Alle Trennlinien und Rahmen 1 px `#C8C5BD`. Nur Links haben eine dunkle Linie. Der Kopf hat keine Linie.
- Schrift Manrope, lokal gehostet. Drei Gewichte: 300 für große Zeilen, 400 für Text, 500 für Navigation, Bereichstitel und Links.
- Fünf Schriftstufen, mehr nicht: Claim, große Zeilen (`--fs-large`, bis 40 px), Projektnamen (`--fs-name`, bis 24 px), Text (`--fs-body`, 17 px), Kleines (`--fs-small`, 14 px).
- Einstieg: nur der Claim und eine Unterzeile, keine Grafik. Ab 850 px steht der Claim in einer Zeile über die volle Breite, darunter zweizeilig und linksbündig.
- Drei nummerierte Bereiche: 01 Projekte, 02 Studio, 03 Kontakt. Die Navigation hat keine Nummern, die Projekte auch nicht.
- Projekte: Bild links (58 %) nur mit feiner Linie, rechts Name ohne Punkt, eine Zeile Text und der Link „Ansehen“. Die ganze Zeile ist klickbar. Mobil Bild über Text. Platzhalter für unfertige Projekte gibt es nicht.
- Die 30 Entwürfe stehen auf `/entwuerfe`, die Startseite verweist mit einer Textzeile darauf.
- Studio: Überschrift und Porträt links, Text rechts in einer Größe.
- Kontakt: die Mailadresse ist die große Zeile.
- Inhalt höchstens 1100 px breit, Rand `clamp(20px, 5.5vw, 90px)`, Umbruch bei 850 px.
- Keine Schatten, keine runden Karten, keine Endlosschleifen.

## Marke
- Wortmarke KNI77 als Pfade (`img/start/wortmarke.svg`) in Kopf und Fuß.
- Das Linienzeichen steht nicht mehr auf der Website, es bleibt für Print.

## Bewegung
- Eine Kurve für alles: `cubic-bezier(.22, 1, .36, 1)`.
- Jede Gruppe blendet einmal ein: Bilder 650 ms, Text 500 ms mit 10 px Weg. Rahmen und Linien stehen still.
- Bei „Bewegung reduzieren“ ist alles aus. Ohne JavaScript bleiben alle Inhalte und Links nutzbar.

## Regeln
- Texte der Startseite sind freigegeben und werden wörtlich verwendet.
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
