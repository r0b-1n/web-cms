# Anleitung für die Redaktion (Marketing)

Diese Anleitung erklärt, wie Sie die Website pflegen. Sie brauchen dafür keine Programmierkenntnisse.

## Anmelden

1. Öffnen Sie `https://<ihre-domain>/admin` im Browser.
2. Melden Sie sich mit Ihrer E-Mail-Adresse und Ihrem Passwort an.

## Eine Seite erstellen

1. Klicken Sie links auf **Seiten** → **Neu erstellen**.
2. Geben Sie einen **Titel** ein. Die URL (der „Slug") wird automatisch daraus erzeugt.
3. Wählen Sie im Reiter **Hero** die Kopfbereich-Variante (Groß mit Bild, Klein nur Text, oder Ohne).
4. Im Reiter **Inhalt** bauen Sie die Seite aus Blöcken zusammen:
   - **Block hinzufügen** klicken und einen Block-Typ wählen (Text, Bild + Text, Karten-Raster, Galerie, Akkordeon, Zitat, Logo-Leiste, Call-to-Action, News-Liste, Formular, Trennlinie …).
   - Blöcke lassen sich per **Ziehen** umsortieren und über das Drei-Punkte-Menü duplizieren oder löschen.
5. Jeder Block hat unten eine **Design**-Gruppe: Hintergrundfarbe (aus der Firmen-Farbpalette), Abstand, Inhaltsbreite und optional eine Anker-ID für Sprungmarken. Die Voreinstellungen passen meistens — Sie müssen hier nichts ändern.

## Unterseiten (Seitenbaum)

Seiten können verschachtelt werden: Wählen Sie in der Seitenleiste eine **Übergeordnete Seite** — die URL wird automatisch z.B. `/unternehmen/team`, und Besucher sehen eine Brotkrumen-Navigation. Maximal 3 Ebenen.

**Wichtig:** Wenn Sie den Slug einer übergeordneten Seite ändern, ändern sich die URLs aller Unterseiten mit. Legen Sie dann unter **Redirects** Weiterleitungen von den alten Adressen an. Veröffentlichen Sie übergeordnete Seiten immer zuerst.

## Live-Vorschau

Klicken Sie oben auf das **Vorschau-Symbol**: Sie sehen die Seite live, während Sie tippen — auch in Handy- und Tablet-Ansicht. Nichts davon ist öffentlich, bis Sie veröffentlichen.

## Speichern, Veröffentlichen, Zurückziehen

- **Als Entwurf speichern**: Änderungen werden gesichert, sind aber nicht öffentlich. Das passiert beim Tippen auch automatisch.
- **Veröffentlichen**: Die Seite geht live.
- **Geplant veröffentlichen**: Über den Pfeil neben „Veröffentlichen" können Sie Datum und Uhrzeit festlegen.
- **Versionen**: Unter „Versionen" können Sie jeden früheren Stand ansehen und wiederherstellen.

## Sprachen (Deutsch / Englisch / Französisch)

- Oben im Bearbeitungsfenster wählen Sie die **Sprache** aus.
- Jede Sprache hat eigene Texte, eigene Blöcke und eine eigene URL (z.B. `/de/ueber-uns`, `/en/about-us`).
- Deutsch ist die Hauptsprache: Was nicht übersetzt ist, zeigt automatisch den deutschen Inhalt.

## News-Beiträge

1. **News** → **Neu erstellen**: Titel, Beitragsbild, Inhalt.
2. Ordnen Sie **Kategorien** zu (unter Meta). Kategorien verwalten Sie unter **Kategorien**.
3. Auf Seiten können Sie den Block **News-Liste** einfügen, um aktuelle Beiträge automatisch anzuzeigen.

## Navigation und Footer

- **Navigation (Header)**: Menüpunkte der Hauptnavigation — pro Sprache pflegbar.
- **Footer**: Links in der Fußzeile.
- **Website-Einstellungen**: Name der Website, Standard-Vorschaubild für Social Media, Kontaktdaten, Social-Media-Profile.

## Formulare

1. Unter **Formulare** → **Neu erstellen** bauen Sie ein Formular aus Feldern zusammen (Text, E-Mail, Auswahl …).
2. Legen Sie die Bestätigungsnachricht und die E-Mail-Empfänger fest.
3. Fügen Sie das Formular auf einer Seite über den Block **Formular** ein.
4. Eingegangene Anfragen finden Sie unter **Formular-Einsendungen** — zusätzlich kommt eine E-Mail.

## Medien

- Unter **Medien** laden Sie Bilder hoch (Ordner zum Sortieren sind möglich).
- Bitte **Alternativtext** ausfüllen (Barrierefreiheit + Google) und keine riesigen Originaldateien hochladen — Fotos vorher auf ca. 2000px Breite verkleinern.

## SEO

Jede Seite/jeder Beitrag hat einen **SEO**-Reiter: Titel und Beschreibung für Google, Vorschaubild für Social Media. Die Felder lassen sich automatisch generieren und dann anpassen.

## Weiterleitungen

Wenn sich eine URL ändert, legen Sie unter **Redirects** eine Weiterleitung von der alten zur neuen Adresse an — so bleiben Google-Treffer und verlinkte Seiten funktionsfähig.

## Datenschutz (DSGVO)

**Impressum & Datenschutzerklärung verknüpfen:** Beide als normale Seiten anlegen, dann unter **Website-Einstellungen → Rechtliches** auswählen. Sie erscheinen automatisch im Footer; die Datenschutzerklärung wird zusätzlich im Cookie-Banner und unter jedem Formular verlinkt.

**Cookie-Banner & Google Analytics:** Unter **Website-Einstellungen → Statistik/Tracking** die Google-Analytics-Mess-ID (Format `G-XXXXXXXXXX`) eintragen. Analytics lädt erst, nachdem Besucher im Cookie-Banner zugestimmt haben — das passiert automatisch, Sie müssen nichts weiter tun. Feld leer = kein Analytics, der Banner bleibt trotzdem (wegen externer Medien) aktiv.

**Videos & Karten (Embed-Block):** Externe Inhalte laden erst nach Klick des Besuchers („Zwei-Klick-Lösung") oder wenn er „Externe Medien" im Cookie-Banner erlaubt hat. Das ist Absicht — bitte nicht umgehen.

**Formular-Einsendungen regelmäßig löschen:** Einsendungen enthalten personenbezogene Daten. Erledigte Anfragen unter **Formular-Einsendungen** löschen (mehrere auswählen → Löschen). Die Frist, die in der Datenschutzerklärung steht, muss eingehalten werden — am besten als monatliche Routine.

## Papierkorb

Gelöschte Seiten, News und Medien landen im **Papierkorb** (oben in der jeweiligen Liste) und können von dort wiederhergestellt oder endgültig gelöscht werden.

## Wartungsmodus

Unter **Website-Einstellungen → Wartungsmodus** schalten Sie die Website für Besucher auf eine Hinweisseite. Sie selbst sehen die Website weiterhin (gelber Hinweisbalken oben).

## Vorlagen

Unter **Vorlagen** bauen Sie wiederverwendbare Seitenaufbauten im gleichen Block-Editor wie bei Seiten. Beim Anlegen einer **neuen** Seite wählen Sie rechts unter „Vorlage" eine aus — der Seitenaufbau wird als Startpunkt kopiert und kann danach frei verändert werden. Wichtig: Die Vorlage wird nur in der Sprache kopiert, in der Sie die Seite anlegen; für weitere Sprachen wechseln Sie die Sprache und füllen den Inhalt dort.

## Popups

Unter **Popups** legen Sie Hinweis-Fenster für Besucher an (z.B. Aktionen, Ankündigungen):

- **Auslöser:** nach X Sekunden, ab einer Scroll-Tiefe oder wenn die Maus die Seite verlässt (Exit).
- **Häufigkeit:** einmal pro Sitzung (empfohlen), einmal pro Tag oder bei jedem Seitenaufruf.
- **Anzeigen auf:** allen Seiten oder nur ausgewählten Seiten.

Ein Popup erscheint erst, wenn der Haken **Aktiv** gesetzt ist. Es wird höchstens ein Popup pro Seitenaufruf gezeigt.

## Kaputte Links finden (404-Protokoll)

Unter **404-Protokoll** sehen Sie, welche nicht existierenden Adressen Besucher aufrufen. Bei häufigen Treffern: unter **Redirects** eine Weiterleitung zur richtigen Seite anlegen.

## Stock-Bilder

Im Admin-Menü unter **Stock-Bilder** suchen Sie frei lizenzierte Fotos (Openverse, kommerzielle Nutzung erlaubt). „Importieren" legt das Bild in der Medien-Bibliothek ab — Urheber und Lizenz stehen automatisch in der Bildunterschrift. Wichtig: Diese Attribution muss bei Verwendung des Bildes sichtbar bleiben (Bildunterschrift nicht löschen).

## Häufige Fragen

**Etwas ist kaputt / sieht falsch aus?** Über „Versionen" den letzten funktionierenden Stand wiederherstellen.

**Ich brauche einen neuen Block-Typ (z.B. Slider)?** Kurzes Ticket an die Entwicklung — neue Blöcke sind kleine Erweiterungen, keine Großprojekte.

**Zwei Personen, eine Seite?** Das System sperrt Dokumente, die gerade von jemand anderem bearbeitet werden.
