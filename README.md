# Japan-Reisekarte 2027

Die Website enthält eine interaktive Karten-Startseite, eine Tagesübersicht und eine eigene Detailseite für jeden Reisetag vom 15.05. bis 28.05.2027. Auf jeder Tagesseite stehen Programm, Strecke, Fahrzeit, Entfernung, Maut/ETC, Parken, Pausen, Hinweise für das 5-jährige Kind, Restaurant-Empfehlungen, kinderfreundliche Aktivitäten und ein Feld für eigene Notizen. Die Notizen werden lokal im Browser gespeichert. Die Seite enthält außerdem eine Offline-&-Daten-Seite mit installierbarem App-Cache sowie Export und Import der persönlichen Notizen, Budgetwerte und Checklisten. Ein automatischer Schreibzugriff auf GitHub ist aus Sicherheitsgründen nicht aktiviert; persönliche Zugriffstoken gehören nicht in eine öffentliche HTML-Datei.

## Aktuelle Version direkt öffnen

Die Links verwenden bewusst den Branch `main` und laden dadurch die neueste veröffentlichte Version.

https://raw.githack.com/seibchristian/japan-reisekarte-2027/main/index.html

Alternative Vorschau:

https://cdn.jsdelivr.net/gh/seibchristian/japan-reisekarte-2027@main/index.html

## HTML-Datei aus GitHub herunterladen

https://raw.githubusercontent.com/seibchristian/japan-reisekarte-2027/main/japan-reisekarte-2027.html

Die Reise führt von Tokio über Hakone, Matsumoto, Takayama, Kyoto und Osaka zum Narita International Airport (NRT). Kartenmaterial © OpenStreetMap; Fotos aus Wikimedia Commons. Fahrzeiten, Entfernungen und Mautbeträge sind Näherungswerte. Öffnungszeiten und Angebote bitte für Mai 2027 nochmals auf den offiziellen Seiten prüfen.

Die Website verwendet einen zentralen `ReiseDaten`-Service mit austauschbarem `LocalStorageAdapter`; eine `FirebaseAdapter`-Schnittstelle ist vorbereitet, aber noch nicht aktiviert. Die lokale Synchronisationslogik bewertet Importdateien nach Änderungszeitpunkt und Geräte-ID, schützt vor älteren Überschreibungen und führt gleichzeitige Notiz-/Checklistenänderungen lokal zusammen. Konfliktinformationen bleiben im Browser.

## Android-App mit Capacitor

Das Repository ist für eine lokale Android-App vorbereitet. Die native Android-Hülle verwendet Capacitor 8 und lädt die vorhandene Website aus dem Verzeichnis `www`. Firebase und andere Cloud-Dienste sind in dieser App-Version nicht aktiviert.

### Voraussetzungen

- Node.js 22 oder neuer
- npm
- Java JDK 21 oder neuer
- Android Studio mit Android SDK und einem passenden Android-SDK-Platform-/Build-Tools-Paket
- Android SDK-Pfad über Android Studio oder `ANDROID_HOME` beziehungsweise `android/local.properties`

### Projekt installieren und synchronisieren

```bash
npm install
npm run prepare:web
npm run cap:sync
```

`prepare:web` kopiert `index.html`, PWA-Dateien und die lokalen Bilddateien reproduzierbar nach `www`. `cap:sync` überträgt diese Dateien in das Android-Projekt.

### Android-Projekt öffnen oder Debug-APK bauen

```bash
npm run android:open
npm run android:build
```

Eine vollständige Anleitung für den Test auf einem physischen Android-Gerät per USB-Debugging steht in [ANDROID-USB-TEST.md](ANDROID-USB-TEST.md). Sie beschreibt die Einrichtung des Geräts, ADB, APK-Installation, Offline-Tests, lokale Konfliktbehandlung und typische Fehler.

Die wichtigsten Prüffälle für die lokale Offline-Synchronisation stehen in [ANDROID-OFFLINE-SYNC-CHECKLIST.md](ANDROID-OFFLINE-SYNC-CHECKLIST.md). Die Checkliste enthält Testschritte und erwartete Ergebnisse für Neustart, Flugmodus, Export/Import und lokale Konflikte.

Die Debug-APK liegt nach einem erfolgreichen Build unter:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Für einen späteren signierten Release-Build wird zunächst ein eigenes Keystore benötigt. Die erzeugte Android-App bleibt bis zur späteren Firebase-Erweiterung vollständig lokal und offlinefähig.
