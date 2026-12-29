# Sprachtrainer – Passwort-Update (29.12.2026)

## Update für die Testumgebung – noch nicht für die Produktivfreigabe

Ausgangspunkt: GitHub-Snapshot vom 19.10.2026 (bea274782ed96ba9a82fd8d321458058764ba7fb).

Neu:
- Passwort im Anmeldeformular sowie im Wiederherstellungsformular anzeigen/verbergen.
- „Passwort vergessen?“: E-Mail-Adresse eingeben, keine Eingabe des alten Passworts nötig.
- Wiederherstellungslink: neues Passwort zweimal eingeben, mindestens 8 Zeichen.
- Nach erfolgreicher Änderung erneute Anmeldung; bei fehlgeschlagener Abmeldung ausdrückliche Rückmeldung, dass die Sitzung noch besteht.
- Ungültige/abgelaufene Links, abweichende Passwörter und Versand-/Speicherfehler werden behandelt.
- Alle neuen Texte auf Deutsch, Englisch, Französisch, Spanisch, Italienisch und Polnisch.
- Keine Änderung am SQL-Schema, den Lernständen, den Tabellen der Mathe-App oder der öffentlichen Supabase-Konfiguration im Quellcode.

### Einspielen
1. Zunächst die vier geänderten App-Dateien `index.html`, `account.js`, `interface.js` und `styles.css` aus diesem Ordner im Repository Sprachtrainer-Test ersetzen. Vorab sicherstellen, dass dessen bisheriger Stand mit dem gelieferten Ausgangscode kompatibel ist. Alternativ ist hier auch der vollständige Ausgangscode mit dem Update enthalten.
2. Die bestehende Konfiguration `config.js` im Test-Repository unverändert lassen. Keine CSV, keine ZIP und keine Tests in das Repository hochladen.
3. In Supabase unter Authentication > URL Configuration kontrollieren, dass die exakten URLs https://chj22.github.io/Sprachtrainer-Test/ und https://chj22.github.io/Sprachtrainer/ in den erlaubten Redirect URLs stehen. Bestehende URLs anderer Apps nicht entfernen.
4. Unter Authentication die E-Mail-Einstellungen und Reset-Password-Vorlage prüfen (keine Zugangsdaten teilen). Der Supabase-Standardmaildienst ist für Team-Adressen eingeschränkt; für andere Benutzer ggf. eigenen Mailversand konfigurieren.
5. Die Testseite direkt in Safari öffnen, nicht als Home-Bildschirm-App installieren: das vorhandene Manifest verweist weiterhin auf die Original-App. Erst nach Freigabe auf die produktive Seite übertragen.

### Abnahmetests (mit einem dafür vorgesehenen Testkonto)
- [ ] Normale Anmeldung und An-/Abmeldung funktionieren wie bisher.
- [ ] Passwort anzeigen und verbergen; Eingabe bleibt dabei unverändert.
- [ ] E-Mail eingeben und „Passwort vergessen?“ ohne altes Passwort drücken.
- [ ] E-Mail kommt an; Link öffnet die Testseite und das Wiederherstellungsformular.
- [ ] Unterschiedliche neue Passwörter werden abgelehnt; danach übereinstimmende Passwörter speichern.
- [ ] Mit dem neuen Passwort anmelden; das alte Passwort wird abgelehnt.
- [ ] Lernstand (Wörter, Sätze, Grammatik, Dialoge) bleibt erhalten.
- [ ] Abgelaufenen oder bereits verwendeten Link testen; neuen Link anfordern.
- [ ] Mehrsprachigkeit und Darstellung auf einem iPhone prüfen.

Hinweis: Original-, Test- und wahrscheinlich Mathe-App nutzen dasselbe Supabase-Auth-Projekt; die Passwortänderung eines Kontos wirkt deshalb auch in anderen Apps, die genau dieses Konto verwenden. Nur mit einem eigens vorgesehenen Testkonto testen.

Prüfstatus: 14 automatisierte Tests mit nachgebildeter DOM-/Supabase-Schnittstelle bestanden. Die Tests bestätigen die Anwendungslogik, nicht den realen Mailversand, die konkrete Supabase-SDK-Integration oder das Browserlayout. Ein vollständiger Browsertest war mangels lauffähiger Chromium-Installation nicht möglich. Die Live-Auth-Einstellungen wurden nicht überprüft oder geändert.

---

## Bisherige Projektdokumentation (Ausgangsstand)


Originaltrainer: https://chj22.github.io/Sprachtrainer/
Separate Testumgebung: https://chj22.github.io/Sprachtrainer-Test/

## Upload
Alle 25 Dateien aus dem entpackten Ordner Sprachtrainer direkt in das Stammverzeichnis des bestehenden Repository Sprachtrainer hochladen und vorhandene Dateien ersetzen. Nicht den Ordner selbst oder die ZIP-Datei hochladen. styles.css und dialogues.js gehören dazu. GitHub Pages verwendet weiterhin main und / (root). Nach der Veröffentlichung die Seite neu laden.

## Übernommene Änderungen
Professionelles Layout mit kompakten Kontoeinstellungen und hervorgehobenem Lernbereich. Lernstand mit eigenen Karten für Wörter, Sätze, Grammatik und Dialoge; große Fehlerzahlen und bernsteinfarbene Markierung bei offenen Fehlern. Alle sechs Menü- und Basissprachen, freie Sprachpaare, Vorlesen nach Antippen, Fehlerwiederholung und gespeicherter Lernstand. Zehn Dialoge mit je sechs Schritten je Sprache, Antwortauswahl und Gesprächsverlauf. Kein Hinweis auf eine Testversion im Originaltrainer.

## Bestehende Datenbank
Der Originaltrainer verwendet die bereits eingerichtete Supabase-Verbindung und dieselben Tabellen wie die Testversion: trainer_attempts_test und trainer_dialog_attempts_test. Die Tabellennamen bleiben erhalten, damit vorhandene Antworten und Lernstände weiter geladen werden. Kein erneutes SQL und keine neue Datenbank erforderlich. Die zuvor ausgeführte Dialog-Erweiterung muss vorhanden sein. config.js enthält ausschließlich die öffentliche Projekt-URL und den Publishable Key.

Site URL: https://chj22.github.io/Sprachtrainer/
Zugelassene Redirect URLs: Originaltrainer und Testumgebung, jeweils mit abschließendem Schrägstrich. Diese Einstellungen wurden bereits vorbereitet.

Ergebnisse werden pro Benutzer und Basis-/Lernsprache gespeichert. Als Gast bleibt das Training nutzbar; Gastantworten werden nicht in die Datenbank übernommen. Fehlerzahlen zählen zuletzt falsch beantwortete Aufgaben je Richtung, nicht alle bisherigen falschen Versuche und nicht noch unbeantwortete Aufgaben.

Die Testumgebung bleibt separat für weitere Änderungen bestehen; beide Seiten nutzen denselben gespeicherten Lernstand.

## Prüfung
Automatisierte Simulationen prüfen alle Sprachpaare, Navigation, Dialoge, Fehlerwiederholung, Lernstand, Offline-Wiederholung und Kontotrennung. Nach dem Upload im Originaltrainer anmelden und den vorhandenen Lernstand prüfen. Eine Prüfung mit zwei echten Supabase-Benutzern steht weiterhin aus. Grammatik-Erklärungen sind weiterhin deutsch; einzelne Grammatikübersetzungen fehlen in manchen Sprachpaaren.

## Installation als iPhone-App
Nach dem Hochladen aller Dateien und des neuen Ordners `icons` die Adresse https://chj22.github.io/Sprachtrainer/ in Safari öffnen, auf **Teilen** tippen und **Zum Home-Bildschirm** wählen. Das Icon mit Buch und Weltkugel wird angezeigt und die App öffnet sich ohne normale Safari-Adressleiste. Bestehende Anmeldedaten können beim ersten Start im Home-Bildschirm erneut erforderlich sein. Eine Internetverbindung ist für die Datenbank-Synchronisation erforderlich.

**Wichtig:** Beim GitHub-Upload die Inhalte des Ordners `Sprachtrainer-main` einschließlich `icons/` ins Repository-Stammverzeichnis hochladen. Der Ordner `icons` muss als Unterordner erhalten bleiben. Es wurde bewusst kein aggressives Offline-Caching eingebaut, damit Updates und gespeicherte Lernstände nicht durch veraltete App-Dateien beeinträchtigt werden.
