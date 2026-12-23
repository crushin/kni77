# KNI77 – Designfestlegung

Stand 23.12.2026, Grundlage: Bauanleitung v2 von Daniel. Maßgeblich sind die Formeln in `styles.css`.

## Gestaltung
- Papier `#F7F6F3`, Graphit `#141414`, Fließtext `#3C3A35`, Beschriftungen `#55524C`. Farbe kommt sonst nur aus den Projekten.
- Einziger Akzent ist Orange `#E2572B`: im mittleren der sieben rechten Striche des Linienzeichens, am Schlusspunkt großer Zeilen (Claim, Titel der Unterseiten, Kontaktsatz) und in den Zeichnungen der Handschrift-Seite. Nicht bei Links, Zahlen oder Zwischentiteln.
- Alle Trennlinien und Rahmen 1 px `#C8C5BD`. Nur Links haben eine dunkle Linie.
- Schrift Manrope, lokal gehostet. Große Zeilen in 300, Fließtext 16 px in 400 mit normaler Laufweite, Bereichstitel 14 px gesperrt in Versalien.
- Bereiche sind nummeriert: 01 Projekte, 02 Entwürfe, 03 Handschrift, 04 Studio, 05 Kontakt. Mobil entfallen die Nummern in der Navigation.
- Inhalt höchstens 1100 px breit, Rand `clamp(20px, 5.5vw, 90px)`, Umbruch bei 850 px.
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
