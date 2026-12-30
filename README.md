# WOrLdBEReiser Appstore

Übersicht aller selbst gebauten Web-Apps (PWA) und Android-Apps (APK) von **WOrLdBEReiser** – veröffentlicht über Firebase Hosting unter **https://apps.worldbereiser.de**.

## Enthaltene Apps

### Web-Apps (PWA)
- **HabitFlow** – Fitness-Habit-Tracker PWA ([habit.worldbereiser.de](https://habit.worldbereiser.de/))
- **WOrLdBEReiser Datumsrechner** – Datumsrechner für Zeitspannen & Tage addieren ([datum.worldbereiser.de](https://datum.worldbereiser.de/))
- **WOrLdBEReiser URL Shortener** – Kurzlinks mit Wunsch-Slug, Ablaufdatum, Klick-Zähler & QR-Code als PNG/SVG ([url.worldbereiser.de](https://url.worldbereiser.de/))

### Android-Apps (APK)
- **EXIF Eraser WB** – Entfernt KI-Flags und sensible Foto-Metadaten mit Vorschau und Batch-Verarbeitung
- **Mensch ärgere dich nicht** – Klassisches lokales Ludo-Brettspiel für bis zu 4 Spieler auf einem Gerät
- **Cash International** – WOrLdBEReiser Währungsumrechner mit Live-Wechselkursen, Charts & Offline-Modus

## APK-Dateien & Screenshots hinzufügen / aktualisieren

1. Signierte `.apk`-Dateien in `public/downloads/` ablegen:
   - `public/downloads/exif-eraser-wb.apk`
   - `public/downloads/mensch-aergere-dich-nicht.apk`
   - `public/downloads/cash-international.apk`
2. Optional hochauflösende Screenshots in `public/assets/screenshots/` ersetzen (empfohlen: 16:10, `.webp`).
3. In `public/apps.json` bei der jeweiligen App `"apkAvailable": true` sowie optional `"version"` und `"size"` eintragen.
4. Neu deployen:
   ```bash
   npx -y firebase-tools@latest deploy --only hosting
   ```

## Lokal testen

```bash
npx -y firebase-tools@latest emulators:start --only hosting
```

## Hosting & DNS
- **Firebase-Projekt:** `apps-worldbereiser`
- **Firebase Hosting URL:** https://apps-worldbereiser.web.app
- **Custom Domain:** https://apps.worldbereiser.de (via Cloudflare DNS)
