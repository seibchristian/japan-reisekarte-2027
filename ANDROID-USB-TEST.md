# Android-App per USB-Debugging testen

Mit dieser Anleitung installierst du die lokale Debug-APK der **Japan-Reise 2027** auf einem physischen Android-Gerät und testest die lokale Datenhaltung ohne Firebase oder andere Cloud-Dienste.

## Voraussetzungen

Du brauchst:

- ein Android-Smartphone oder Tablet,
- ein USB-Kabel, das Daten übertragen kann,
- einen Windows-, macOS- oder Linux-Computer,
- Android Studio mit Android SDK und Platform-Tools,
- Node.js 22 oder neuer,
- Java JDK 21 oder neuer,
- das Repository `seibchristian/japan-reisekarte-2027`.

Die App-Version in diesem Test verwendet nur lokale Daten. Budget, Notizen, Checkliste und Konfliktinformationen verlassen das Gerät nicht.

## 1. Android-Gerät vorbereiten

### Entwickleroptionen aktivieren

1. Öffne auf dem Gerät **Einstellungen → Über das Telefon**.
2. Suche nach **Build-Nummer**. Je nach Hersteller liegt sie unter **Softwareinformationen**.
3. Tippe siebenmal auf **Build-Nummer**.
4. Bestätige die Displaysperre, falls Android danach fragt.
5. Öffne anschließend **Einstellungen → System → Entwickleroptionen**. Bei manchen Herstellern findest du den Bereich direkt in den Haupteinstellungen.
6. Aktiviere **USB-Debugging**.

Die Bezeichnungen können je nach Hersteller und Android-Version leicht abweichen.

### USB-Verbindung herstellen

1. Entsperre das Smartphone.
2. Verbinde es mit dem USB-Kabel.
3. Öffne die USB-Benachrichtigung auf dem Smartphone.
4. Wähle **Dateiübertragung / Android Auto** oder eine vergleichbare Datenoption.
5. Bestätige den Dialog **USB-Debugging zulassen?** mit **Zulassen**.
6. Aktiviere optional **Von diesem Computer immer zulassen**, wenn du dem eigenen Computer dauerhaft vertraust.

Verwende bei Problemen ein anderes Kabel oder einen anderen USB-Anschluss. Viele Kabel laden nur und übertragen keine Daten.

## 2. Verbindung mit ADB prüfen

ADB steht für **Android Debug Bridge**. Das Programm gehört zu den Android SDK Platform-Tools.

Öffne ein Terminal im Projektverzeichnis und führe aus:

```bash
adb version
adb devices
```

Bei einer funktionierenden Verbindung erscheint eine Ausgabe ähnlich wie:

```text
List of devices attached
R58M123456A    device
```

Der Status muss `device` lauten. Wenn auf dem Smartphone noch ein Berechtigungsdialog erscheint, bestätige ihn und führe `adb devices` erneut aus.

### Windows: fehlender Treiber

Wenn Windows das Gerät nicht erkennt, installiere den passenden USB-Treiber des Smartphone-Herstellers. Für Google-Geräte kann der Google-USB-Treiber über den SDK Manager installiert werden.

Danach:

1. USB-Kabel trennen.
2. Auf dem Smartphone USB-Debugging kurz deaktivieren und wieder aktivieren.
3. Das Gerät erneut verbinden.
4. `adb devices` erneut ausführen.

### macOS und Linux

Unter macOS werden normalerweise keine zusätzlichen Herstellertreiber benötigt. Unter Linux kann eine udev-Regel des Herstellers erforderlich sein. Nach Änderungen an udev-Regeln das Gerät trennen und wieder verbinden.

## 3. Projekt vorbereiten

Klone das Repository oder öffne den bereits vorhandenen Projektordner:

```bash
git clone https://github.com/seibchristian/japan-reisekarte-2027.git
cd japan-reisekarte-2027
```

Installiere die Node-Abhängigkeiten:

```bash
npm install
```

Synchronisiere die Website mit der Capacitor-App:

```bash
npm run cap:sync
```

Dieser Befehl kopiert die aktuelle Website nach `www` und anschließend in die Android-App. Firebase wird dabei nicht aktiviert.

## 4. Debug-APK bauen

Baue die APK mit:

```bash
npm run android:build
```

Die Datei entsteht hier:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Falls der Ordner `android` noch nicht existiert, einmalig ausführen:

```bash
npm run android:add
npm run cap:sync
```

Für den APK-Test wird kein Release-Keystore benötigt. Die Debug-APK ist für private Tests gedacht.

## 5. APK per USB installieren

Prüfe zuerst erneut das angeschlossene Gerät:

```bash
adb devices
```

Installiere anschließend die APK:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

Die Option `-r` aktualisiert eine bereits installierte Version und versucht, deren lokale App-Daten zu behalten.

Wenn mehrere Geräte angeschlossen sind, verwende die Seriennummer:

```bash
adb -s DEINE_SERIENNUMMER install -r android/app/build/outputs/apk/debug/app-debug.apk
```

Nach erfolgreicher Installation öffne **Japan-Reise 2027** aus der App-Übersicht des Geräts.

## 6. App-Funktion testen

Führe die Tests in dieser Reihenfolge durch.

### Start und Offline-Modus

1. Starte die App.
2. Öffne **Offline & Daten**.
3. Prüfe, ob der Speicheradapter `localStorage` angezeigt wird.
4. Prüfe, ob der Status die lokale Speicherung und den Offline-Betrieb meldet.
5. Aktiviere den Flugmodus.
6. Starte die App erneut.
7. Öffne Karte, Tagesseiten, Budget, Checkliste und Offline-Seite.

Die Grundfunktionen und die persönlichen lokalen Daten müssen auch ohne Internet erreichbar sein. Karte, Live-Wechselkurs und externe Links können ohne Verbindung eingeschränkt sein.

### Lokale Datenhaltung

1. Trage im Budget einen gut erkennbaren Testwert ein, zum Beispiel `12345` Yen.
2. Schreibe eine Testnotiz auf einer Tagesseite.
3. Ändere einen Checklistenstatus.
4. Beende die App vollständig.
5. Starte sie erneut.
6. Prüfe, ob alle drei Änderungen vorhanden sind.

### Export und Import

1. Öffne **Offline & Daten**.
2. Tippe auf **Daten exportieren**.
3. Speichere die JSON-Datei an einem leicht auffindbaren Ort.
4. Ändere oder lösche einen Testwert.
5. Wähle **Daten importieren**.
6. Importiere die gespeicherte JSON-Datei.
7. Prüfe, ob die exportierten Werte wieder vorhanden sind.

Verwende für den ersten Test nur Testdaten. Die Exportdatei enthält persönliche Reiseplan-Daten.

### Lokale Konfliktbehandlung

Die Konfliktlogik kann über zwei Exportdateien getestet werden:

1. Erstelle auf Gerät A einen Export.
2. Erstelle auf Gerät B oder in einer Kopie der Datei eine andere Änderung.
3. Importiere einen älteren Export in den aktuelleren lokalen Datenstand.
4. Prüfe, dass der aktuellere lokale Stand erhalten bleibt.
5. Importiere einen Export mit gleichzeitiger Änderung.
6. Prüfe auf **Offline & Daten**, ob der Konflikt erkannt und lokal zusammengeführt wurde.

Firebase ist in dieser Testversion nicht beteiligt. Die Anzeige bezieht sich ausschließlich auf lokale Speicherung, lokale Importe und lokale Konfliktbehandlung.

## 7. App-Protokoll ansehen

Für die Laufzeitprotokolle kannst du Logcat verwenden:

```bash
adb logcat
```

Die Ausgabe ist sehr umfangreich. Filtere unter Linux oder macOS nach dem App-Namen oder Capacitor:

```bash
adb logcat | grep -i -E "capacitor|japan|chromium"
```

Unter Windows PowerShell kannst du die Ausgabe mit `Select-String` filtern:

```powershell
adb logcat | Select-String -Pattern "capacitor|japan|chromium"
```

Beende Logcat mit `Ctrl+C`.

## 8. App-Daten löschen und Test zurücksetzen

Wenn du einen Test von vorne beginnen möchtest, deinstalliere die App:

```bash
adb uninstall de.chris.japanreise2027
```

Danach installierst du die APK erneut:

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

Die Deinstallation löscht die lokalen App-Daten. Exportiere wichtige Testdaten vorher, wenn du sie behalten möchtest.

Alternativ kannst du die App auf dem Gerät über **Einstellungen → Apps → Japan-Reise 2027 → Speicher → Daten löschen** zurücksetzen.

## Häufige Fehler

| Meldung oder Problem | Lösung |
|---|---|
| `adb: command not found` | Android SDK Platform-Tools installieren und den `platform-tools`-Ordner zum PATH hinzufügen. |
| Gerät erscheint nicht | Gerät entsperren, Datenkabel verwenden, USB-Modus auf Dateiübertragung stellen und USB-Debugging prüfen. |
| Status `unauthorized` | Dialog auf dem Gerät bestätigen. Falls nötig, USB-Debugging-Berechtigungen in den Entwickleroptionen widerrufen und erneut verbinden. |
| Status `offline` | Kabel neu verbinden, `adb kill-server` und danach `adb start-server` ausführen. |
| `more than one device/emulator` | Mit `adb devices` die Seriennummer ermitteln und `adb -s SERIENNUMMER ...` verwenden. |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Vorherige App-Version deinstallieren und die APK erneut installieren. |
| App zeigt alte Website | `npm run cap:sync` ausführen, APK neu bauen und mit `adb install -r` aktualisieren. |
| Build findet kein Android SDK | Android Studio installieren, SDK und Build Tools einrichten und `ANDROID_HOME` oder `android/local.properties` konfigurieren. |
| APK startet, aber externe Inhalte fehlen | Flugmodus ausschalten und prüfen, ob die externe Verbindung verfügbar ist. Lokale Inhalte müssen trotzdem funktionieren. |

## Erfolgscheckliste

Der USB-Test ist erfolgreich, wenn:

- `adb devices` das Gerät mit Status `device` zeigt,
- die Debug-APK ohne Installationsfehler installiert wird,
- die App startet,
- Budget, Notizen und Checkliste nach einem Neustart erhalten bleiben,
- Export und Import funktionieren,
- die Offline-Seite den lokalen Adapter anzeigt,
- die App im Flugmodus weiterhin lokale Reiseinformationen öffnet,
- ältere Importe den aktuellen Stand nicht überschreiben,
- Konflikte lokal erkannt und verarbeitet werden.
