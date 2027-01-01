# WOrLdBEReiser Appstore

Übersicht aller selbst gebauten Web-Apps (PWA) und Android-Apps (APK) von **WOrLdBEReiser** – veröffentlicht über Firebase Hosting unter **https://apps.worldbereiser.de**.

## Enthaltene Apps

### Web-Apps (PWA)
- **HabitFlow** – Fitness-Habit-Tracker PWA ([habit.worldbereiser.de](https://habit.worldbereiser.de/) · [Code](https://github.com/Felix24688/habit-tracker))
- **WOrLdBEReiser Datumsrechner** – Datumsrechner für Zeitspannen & Tage addieren ([datum.worldbereiser.de](https://datum.worldbereiser.de/) · [Code](https://github.com/Felix24688/datumsrechner))
- **WOrLdBEReiser URL Shortener** – Kurzlinks & QR-Codes ([url.worldbereiser.de](https://url.worldbereiser.de/) · [Code](https://github.com/Felix24688/url-shortener))
- **WOrLdBEReiser Uhr** – Digitale Weltuhr, Zeitzonenvergleich, Timer, Stoppuhr & Intervall-Timer ([uhr.worldbereiser.de](https://uhr.worldbereiser.de/) · [Code](https://github.com/Felix24688/uhr))
- **WOrLdBEReiser Ausgaben** – Geteiltes Reise-Haushaltsbuch als Offline-PWA mit Budget, Forecast, Statistiken & Infografik-PDF ([ausgaben.worldbereiser.de](https://ausgaben.worldbereiser.de/) · [Code](https://github.com/Felix24688/ausgaben))

### Android-Apps (APK – automatische GitHub-Releases)
- **EXIF Eraser WB** – Entfernt KI-Flags und sensible Foto-Metadaten mit Vorschau & Batch-Verarbeitung ([APK-Download](https://github.com/Felix24688/EXIF-Eraser/releases/latest/download/exif-eraser-wb.apk) · [Code](https://github.com/Felix24688/EXIF-Eraser))
- **Mensch ärgere dich nicht** – Klassisches lokales Ludo-Brettspiel für bis zu 4 Spieler ([APK-Download](https://github.com/Felix24688/Mensch-rgere-dich-nicht/releases/latest/download/mensch-aergere-dich-nicht.apk) · [Code](https://github.com/Felix24688/Mensch-rgere-dich-nicht))
- **Cash International** – WOrLdBEReiser Währungsumrechner mit Live-Wechselkursen, Charts & Offline-Modus ([APK-Download](https://github.com/Felix24688/W-hrungsumrechner/releases/latest/download/cash-international.apk) · [Code](https://github.com/Felix24688/W-hrungsumrechner))

## Automatischer APK-Build-Flow (Google AI Studio → Appstore)

1. In Google AI Studio Änderungen an einer der Android-Apps über **GitHub Sync** auf `main` pushen.
2. Der hinterlegte Workflow `.github/workflows/build-apk.yml` im jeweiligen Android-Repo baut und signiert automatisch eine neue Release-APK (`assembleRelease`) und aktualisiert das `latest` GitHub Release.
3. Da `public/apps.json` direkt auf `.../releases/latest/download/<app>.apk` zeigt, liefert **https://apps.worldbereiser.de** automatisch immer die neueste APK aus – ohne manuelles Re-Deploy des Appstores.

## Lokal testen

```bash
npx -y firebase-tools@latest emulators:start --only hosting
```

## Hosting & DNS
- **Firebase-Projekt:** `apps-worldbereiser`
- **Firebase Hosting URL:** https://apps-worldbereiser.web.app
- **Custom Domain:** https://apps.worldbereiser.de (via Cloudflare DNS)
- **GitHub-Profil:** https://github.com/Felix24688
