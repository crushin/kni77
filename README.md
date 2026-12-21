# KNI77

Website von KNI77 (Daniel Knitt). Statische Seite, reines HTML und CSS, kein Build-Schritt.

- `index.html` – Startseite, 1:1 nach dem freigegebenen Mockup
- `impressum.html`, `datenschutz.html` – Rechtstexte
- `styles.css` – alle Styles, Farben als CSS-Variablen
- `fonts/` – Manrope, selbst gehostet (keine Verbindung zu Google Fonts, SIL Open Font License)
- `DESIGN.md` – verbindliche Designfestlegung

Lokal ansehen: `python3 -m http.server` im Ordner starten und http://localhost:8000 öffnen.

## Vorschauen (Manufaktur)

Kundenprojekte laufen als eigenes Vercel-Projekt unter `<projekt>.vorschau.kni77.de`.
`vorschau/<projekt>/index.html` ist nur der Kurzlink `kni77.de/vorschau/<projekt>` dorthin
(Weiterleitung, `noindex`). Neues Projekt: Ordner kopieren, Ziel-URL zweimal ersetzen.
