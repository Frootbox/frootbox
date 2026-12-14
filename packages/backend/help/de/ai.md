---
title: KI
---
**KI** zeigt, welcher Anbieter für die KI der Website antwortet, was sie
in einem Monat gekostet hat und wie viel vom monatlichen Limit übrig ist.
Die Seite erscheint, sobald ein Anbieter installiert ist, z. B.
Anthropic.

## Einrichten

1. Hinterlege den API-Schlüssel des Anbieters unter **Einstellungen**
   beim Anbieter.
2. Lege unter **Einstellungen**, **KI** ein **monatliches Limit in
   US-Dollar** fest. Erreichen die Kosten des Monats es, pausiert die KI
   bis zum nächsten Monat. Die Website läuft weiter wie bisher, nur die
   KI fehlt.
3. Wähle **Verbindung testen**. Sie schickt einen kurzen Satz und zeigt
   die Antwort, die Tokens und was sie gekostet hat.

## Wer sie nutzen darf

Admins dürfen die KI nutzen. Für andere Rollen ergänze unter **Rollen**
das Recht `ai.use`. Die KI handelt mit den Rechten der Person, die sie
fragt: Sie kann nichts ändern, was diese Person nicht ändern könnte.

## Im Bearbeitungsmodus

Ist die KI für Dich da, findest Du sie an drei Stellen. Sie schlägt nur
vor, gespeichert wird erst, wenn Du übernimmst.

- **Mit KI schreiben** am Reiter einer Überschrift, eines Texts oder
  eines Rich Texts der Seite: Umformulieren, Kürzen, Ausführlicher,
  Korrigieren, **Übersetzen aus** einer anderen Sprache der Seite oder
  eine eigene Anweisung, bei einem leeren Feld Stichworte. Der Vorschlag
  steht neben dem bisherigen Text, mit **Übernehmen**, **Noch einmal**
  und **Verwerfen**. Übernehmen lässt sich rückgängig machen wie jede
  Eingabe.
- **Vorschlag der KI** unter dem Alternativtext im Bilddialog: Die KI
  sieht eine verkleinerte Fassung des Bilds.
- **Titel und Beschreibung von der KI** im Panel **Seite**: aus dem Text
  des Entwurfs, **Speichern** behält sie.

## Der Assistent

**Assistent** in der Seitenleiste öffnet einen Chat. Frag, wie etwas
geht, oder sag, was sich ändern soll, z. B. „Welche Seiten haben keine
Beschreibung?“ oder „Benenne die Seite Team in Unser Team um“.

- Fragen zur Bedienung beantwortet er aus dieser Hilfe, Inhalte findet
  er über die Suche und die Sitemap.
- Er handelt mit Deinen Rechten. Jeder Schritt steht im Chat, eine
  Änderung mit **Rückgängig** und im Protokoll auf dem Kanal KI.
- Änderungen landen im Entwurf. Bevor er veröffentlicht, löscht oder an
  Benutzern, Rollen, Einstellungen oder Erweiterungen etwas ändert,
  fragt er mit **Ausführen** und **Ablehnen**.
- Das Gespräch bleibt beim Wechsel zwischen Bildschirmen erhalten, bis
  Du den Tab schließt oder **Neues Gespräch** wählst. Es wird nicht
  gespeichert.

## Kosten

Jede Anfrage zählt mit ihren Tokens und den Preisen ihres Modells, nach
Tag, Funktion, Person und Modell. Du bezahlst den Anbieter direkt; die
Zahlen hier sind eine Schätzung nach seinen Listenpreisen.

**Preise** zeigt, woher sie kommen: vom Hub bei einer Website, die mit
frootbox.de verbunden ist, er hält sie aktuell, sonst aus dem Modul des
Anbieters oder für einen eigenen Vertrag aus `config/app.yaml`.

## Datenschutz

Zum Anbieter geht nur, was eine Funktion schickt, z. B. der Text, an dem
Du arbeitest, nie die ganze Website. Beim Assistenten sind das das
Gespräch und die Ergebnisse der Schritte, die er ausführt, also auch
Inhalte, die er liest. Nenne den Anbieter in Deiner
Datenschutzerklärung als Auftragsverarbeiter.
