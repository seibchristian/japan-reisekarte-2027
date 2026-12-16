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

Die Website verwendet jetzt einen zentralen `ReiseDaten`-Service mit austauschbarem `LocalStorageAdapter`; eine `FirebaseAdapter`-Schnittstelle ist vorbereitet, aber noch nicht aktiviert.

Die Offline-Seite enthält eine detaillierte Synchronisationsanzeige mit Verbindungsstatus, Adapter, letzter lokaler Änderung und Umfang der gespeicherten Daten.

Die lokale Synchronisationslogik bewertet Importdateien nach Änderungszeitpunkt und Geräte-ID, schützt vor älteren Überschreibungen und führt gleichzeitige Notiz-/Checklistenänderungen lokal zusammen. Konfliktinformationen bleiben im Browser.
