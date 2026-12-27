# Checkliste: Offline-Synchronisation auf dem Android-Gerät

Diese Checkliste prüft die lokale Datenhaltung der Android-App **Japan-Reise 2027**. Firebase und andere Cloud-Dienste sind in dieser Version nicht aktiviert. Die Tests prüfen deshalb lokale Speicherung, Offline-Betrieb, Export/Import und lokale Konfliktbehandlung.

## Testvorbereitung

- [ ] Debug-APK ist auf dem Android-Gerät installiert.
- [ ] Das Gerät ist entsperrt und die App **Japan-Reise 2027** startet.
- [ ] Ein Testwert für Budget, Notiz und Checkliste ist festgelegt.
- [ ] Für Importtests steht eine Exportdatei zur Verfügung.
- [ ] Für Konflikttests werden nur Testdaten verwendet.
- [ ] Vorhandene persönliche Daten wurden bei Bedarf exportiert.

Empfohlene Testwerte:

- Budget: `12345` Yen
- Notiz: `Offline-Test – Gerät A`
- Checkliste: Status `geplant`

## Ergebnisbewertung

Markiere einen Test erst als bestanden, wenn das erwartete Ergebnis eingetreten ist. Notiere bei einem Fehler die Android-Version, das Gerätemodell und die APK-Version.

| Status | Bedeutung |
|---|---|
| ☐ | Noch nicht getestet |
| ✓ | Bestanden |
| ✗ | Fehlgeschlagen |
| — | Für diesen Test nicht relevant |

## A. App-Start und lokaler Speicher

### OFF-01: Erster Start

- **Schritte:** App starten und **Offline & Daten** öffnen.
- **Erwartet:** Die Seite wird angezeigt. Der Speicheradapter steht auf `localStorage`. Firebase wird als vorbereitet, aber nicht aktiviert angezeigt.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-02: Leerer oder neuer lokaler Datensatz

- **Schritte:** Wenn die App frisch installiert wurde, Budget, Checkliste und Notizen öffnen.
- **Erwartet:** Die App zeigt leere oder voreingestellte lokale Bereiche ohne Fehlermeldung.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-03: Lokale Änderung speichern

- **Schritte:** Budgetwert `12345` Yen eintragen und speichern. Eine Testnotiz anlegen. Einen Checklistenstatus auf `geplant` setzen.
- **Erwartet:** Jede Änderung wird in der Oberfläche bestätigt. Der Synchronisationsstatus aktualisiert den Zeitpunkt der letzten lokalen Änderung.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-04: App-Neustart

- **Schritte:** App über die Übersicht vollständig schließen und erneut starten.
- **Erwartet:** Budget, Notiz und Checklistenstatus sind unverändert vorhanden.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-05: Hintergrund und Prozesswechsel

- **Schritte:** Eine Änderung speichern. Die App in den Hintergrund schicken. Eine andere App öffnen. Danach zur Reise-App zurückkehren.
- **Erwartet:** Die gespeicherte Änderung bleibt vorhanden. Die App zeigt keinen leeren oder beschädigten Datenstand.
- **Ergebnis:** ☐
- **Notiz:**

## B. Vollständiger Offline-Betrieb

### OFF-06: Flugmodus aktivieren

- **Schritte:** Flugmodus einschalten. Die App starten oder neu laden.
- **Erwartet:** Die lokale Benutzeroberfläche öffnet sich. Der Status zeigt Offlinebetrieb oder lokale Daten aktiv.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-07: Offline-Seiten öffnen

- **Schritte:** Im Flugmodus Karte, Tagesübersicht, Budget, Checkliste, Offline-Seite und mindestens drei Tagesseiten öffnen.
- **Erwartet:** Lokale Inhalte sind erreichbar. Externe Kartenkacheln, Live-Wechselkurs und externe Links dürfen ohne Internet fehlen.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-08: Offline-Änderung speichern

- **Schritte:** Im Flugmodus einen zweiten Testwert eintragen und speichern.
- **Erwartet:** Die Änderung wird lokal gespeichert. Die Oberfläche meldet keinen Cloud-Fehler.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-09: Offline-Neustart

- **Schritte:** App im Flugmodus schließen und erneut öffnen.
- **Erwartet:** Der zweite Testwert ist vorhanden. Die App benötigt keine Internetverbindung zum Öffnen lokaler Daten.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-10: Wiederverbindung

- **Schritte:** Flugmodus ausschalten und die App erneut öffnen.
- **Erwartet:** Der Verbindungsstatus wechselt auf Online. Lokale Daten bleiben unverändert. Es wird keine Firebase-Synchronisierung vorgetäuscht.
- **Ergebnis:** ☐
- **Notiz:**

## C. Synchronisationsstatus prüfen

### OFF-11: Statusanzeige im Onlinebetrieb

- **Schritte:** **Offline & Daten** öffnen.
- **Erwartet:** Die Anzeige nennt Verbindung, Speicheradapter, letzte lokale Änderung und gespeicherte Bereiche.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-12: Statusanzeige im Offlinebetrieb

- **Schritte:** Flugmodus einschalten und **Offline & Daten** öffnen.
- **Erwartet:** Die Anzeige meldet Offlinebetrieb. Der lokale Speicheradapter bleibt aktiv. Die Cloud-Synchronisierung wird nicht als aktiv angezeigt.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-13: Status nach lokaler Änderung

- **Schritte:** Im Budget, in einer Notiz oder in der Checkliste eine Änderung speichern.
- **Erwartet:** Der Zeitpunkt der letzten lokalen Änderung und der Datenumfang aktualisieren sich.
- **Ergebnis:** ☐
- **Notiz:**

## D. Export und Import

### OFF-14: Export erzeugen

- **Schritte:** **Offline & Daten → Daten exportieren** wählen.
- **Erwartet:** Eine JSON-Datei wird erstellt. Sie enthält den Reise-Datensatz mit Budget, Checkliste, Notizen, Wechselkurs, `schemaVersion`, `updatedAt` und `deviceId`.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-15: Import des gleichen Datenstands

- **Schritte:** Den gerade erzeugten Export wieder importieren.
- **Erwartet:** Die Daten bleiben gültig. Es entsteht kein unnötiger Datenverlust.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-16: Neuerer Import

- **Schritte:** Eine Exportdatei mit einer zusätzlichen Testnotiz oder einem geänderten Testwert importieren, deren Änderungszeitpunkt neuer ist als der lokale Stand.
- **Erwartet:** Der neuere Import wird übernommen. Der lokale Synchronisationsstatus dokumentiert den Import.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-17: Ungültiger Import

- **Schritte:** Eine beliebige JSON-Datei oder eine Datei mit falschem Reiseformat importieren.
- **Erwartet:** Der Import wird abgelehnt. Die vorhandenen lokalen Daten bleiben erhalten.
- **Ergebnis:** ☐
- **Notiz:**

## E. Lokale Konfliktbehandlung

Für diese Tests zwei getrennte Exportstände verwenden. Die Testdateien dürfen keine echten persönlichen Daten enthalten.

### OFF-18: Älterer Import

- **Schritte:** Einen Export mit einem älteren `updatedAt` importieren. Die Datei soll einen zusätzlichen Testwert enthalten.
- **Erwartet:** Der ältere Import wird als älter erkannt. Der aktuelle lokale Stand bleibt erhalten. Der zusätzliche Testwert wird nicht übernommen.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-19: Gleichzeitige Änderung

- **Schritte:** Einen Export von einem zweiten Testgerät oder eine Kopie mit gleicher Änderungszeit und anderer `deviceId` importieren. Ergänze dort eine eigene Testnotiz.
- **Erwartet:** Ein Konflikt wird erkannt. Die lokale Logik führt die Daten zusammen. Die zusätzliche Notiz bleibt erhalten, während vorhandene lokale Werte Vorrang haben.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-20: Konfliktanzeige

- **Schritte:** Nach OFF-19 **Offline & Daten** öffnen.
- **Erwartet:** Die Anzahl erkannter Konflikte ist größer als `0`. Die Anzeige beschreibt die lokale Zusammenführung.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-21: Konfliktdaten nach Neustart

- **Schritte:** App schließen und erneut starten. Danach die Offline-Seite öffnen.
- **Erwartet:** Die Konfliktinformationen und der lokale Datenstand bleiben vorhanden.
- **Ergebnis:** ☐
- **Notiz:**

## F. Datenintegrität und Zurücksetzen

### OFF-22: Wechselkurs ohne Internet

- **Schritte:** Im Flugmodus den Yen-Euro-Rechner öffnen.
- **Erwartet:** Der zuletzt lokal gespeicherte Wechselkurs oder der lokale Fallback wird verwendet. Die App stürzt nicht ab.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-23: Keine unerwartete Cloud-Aktivität

- **Schritte:** Im Onlinebetrieb Budget, Notiz und Checkliste ändern. Danach den Synchronisationsstatus prüfen.
- **Erwartet:** Die Daten werden als lokal gespeichert angezeigt. Firebase steht weiterhin auf vorbereitet, aber nicht aktiviert.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-24: App-Daten zurücksetzen

- **Schritte:** Testdaten exportieren. Danach über Android **Einstellungen → Apps → Japan-Reise 2027 → Speicher → Daten löschen** ausführen.
- **Erwartet:** Der nächste Start beginnt mit einem neuen lokalen Datenstand. Die exportierte JSON-Datei bleibt außerhalb der App verfügbar.
- **Ergebnis:** ☐
- **Notiz:**

### OFF-25: Daten aus Sicherung wiederherstellen

- **Schritte:** Die exportierte JSON-Datei importieren.
- **Erwartet:** Budget, Notizen und Checklistenstatus werden wiederhergestellt.
- **Ergebnis:** ☐
- **Notiz:**

## Testprotokoll

| Feld | Eintrag |
|---|---|
| Gerät | |
| Android-Version | |
| App-/APK-Version | |
| Testdatum | |
| Tester | |
| Ergebnis | ☐ bestanden / ☐ teilweise / ☐ fehlgeschlagen |
| Fehlerbeschreibung | |
| Screenshot oder Logcat-Datei | |

## Abschlusskriterien

Der lokale Offline-Test gilt als bestanden, wenn:

- [ ] lokale Änderungen nach App-Neustart erhalten bleiben,
- [ ] die App im Flugmodus lokale Reiseinformationen öffnet,
- [ ] Offline-Änderungen gespeichert werden,
- [ ] die Statusanzeige Online und Offline korrekt unterscheidet,
- [ ] Export und Import funktionieren,
- [ ] ältere Daten den aktuellen Stand nicht überschreiben,
- [ ] gleichzeitige Änderungen lokal zusammengeführt werden,
- [ ] Konflikte nach einem Neustart erhalten bleiben,
- [ ] keine Firebase-Synchronisierung angezeigt oder ausgeführt wird,
- [ ] ein Export nach dem Zurücksetzen die lokalen Daten wiederherstellen kann.
