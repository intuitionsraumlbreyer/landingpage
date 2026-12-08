# So schreibst du einen neuen Blogbeitrag

1. Lege im Ordner `_posts` eine neue Datei an. Der Name muss so aussehen:
   `JJJJ-MM-TT-titel-mit-bindestrichen.md`, zum Beispiel `2027-01-15-mut-zur-pause.md`.
   Der Teil nach dem Datum wird zur Adresse: `intuitionsraum.online/blog/mut-zur-pause.html`.
2. Kopiere diesen Kopf an den Anfang der Datei und passe ihn an:

   ```
   ---
   title: Mut zur Pause
   beschreibung: "Ein bis zwei Sätze für Google und die Blog-Übersicht."
   bild: /images/dein-bild.jpg
   bild_alt: Kurze Beschreibung des Bildes
   kategorien: [Intuition, Selbstkontakt]
   ---
   ```

   `bild`, `bild_alt` und `kategorien` sind freiwillig und können weggelassen werden.
   Bilder legst du in den Ordner `images`.
3. Darunter schreibst du den Text. Ein paar Formatierungen:
   - Leerzeile = neuer Absatz
   - `## Zwischenüberschrift`
   - `**fett**` und `*kursiv*`
   - `> Zitat`
   - `1.` / `-` am Zeilenanfang für Listen
   - `[Linktext](/kontakt.html)` für Links
4. Einen Entwurf, der noch nicht online gehen soll, markierst du im Kopf mit `published: false`.

Neue Beiträge erscheinen automatisch auf der Blog-Übersicht, in der Sitemap und im RSS-Feed (`/blog/feed.xml`).
