# KNI77

Website von KNI77 (Daniel Knitt). Statische Seite, reines HTML und CSS, kein Build-Schritt.

- `index.html` – Startseite (Arbeiten mit Manufaktur, Produkte, Studio mit Handschrift, Kontakt)
- `impressum.html`, `datenschutz.html` – Rechtstexte
- `styles.css` – alle Styles, Farben als CSS-Variablen
- `fonts/` – Geist, selbst gehostet (keine Verbindung zu Google Fonts, SIL Open Font License). Die Wortmarke liegt als Pfad im HTML und braucht keine Schrift
- `DESIGN.md` – verbindliche Designfestlegung
- `vercel.json` – Weiterleitung `/gardens` zur Vorschau von Gardens of Jewellery (Repo `gardens`), bis deren Domain umgezogen ist

Lokal ansehen: `python3 -m http.server` im Ordner starten und http://localhost:8000 öffnen.
