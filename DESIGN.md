# KNI77 – Designfestlegung

Stand 23.12.2026, Grundlage: Bauanleitung v2 von Daniel. Maßgeblich sind die Formeln in `styles.css`.

## Gestaltung
- Papier `#F7F6F3`, Graphit `#141414`. Farbe kommt sonst nur aus den Projekten.
- Einziger Akzent ist Orange `#E2572B`, nur am Schlusspunkt: im Claim, beim Titel der Projektseiten und am Ende des Kontaktsatzes. Nirgends sonst, auch nicht bei Links, Zahlen oder Zwischentiteln.
- Haarlinien 1 px in Graphit mit 32 % Deckkraft, Bildrahmen 1 px `#5F5E59`.
- Schrift Manrope (200 bis 800), lokal gehostet.
- Inhalt höchstens 1100 px breit, Rand `clamp(20px, 5.5vw, 90px)`, ein Umbruch bei 850 px.
- Mosaik mit gedämpfter Farbe, ab 850 px als Streifen aus 10 × 3 Kacheln, mobil 5 × 6. Volle Farbe bei Hover, Fokus und in der Vergrößerung.
- Porträt freigestellt direkt auf dem Seitenhintergrund, ohne Kasten.
- Keine Schatten, keine runden Karten, keine Endlosschleifen.

## Marke
- Wortmarke KNI77 als Pfade (`img/start/wortmarke.svg`) in Kopf und Fuß.
- Das Linienzeichen steht im Einstieg, mobil mittig über dem Claim, am Desktop rechts. Seine Bedeutung wird auf der Seite nicht erklärt.

## Bewegung
- Das Linienzeichen zeichnet sich einmal (750 ms, 34 ms Versatz), Bilder erscheinen einmal (580 ms).
- Bei „Bewegung reduzieren“ ist alles aus. Ohne JavaScript bleiben alle Inhalte und Links nutzbar.

## Regeln
- Texte der Startseite sind freigegeben und werden wörtlich verwendet.
- Material von Gardens of Jewellery erst nach Freigabe des Kunden in dieses öffentliche Repo.
- Die gezeigten Betriebe im Mosaik sind Entwürfe, keine Kunden.
- Interne Links ohne `.html`. Bei Änderungen an CSS oder JS den Parameter `?v=` auf allen Seiten hochzählen.
