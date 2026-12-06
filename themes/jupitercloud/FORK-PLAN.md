# Jupiter Cloud Login UI

- [x] Eigene Guest-Layout- und Login-Template-Overrides in `core/templates/` ergänzt.
- [x] Eigenständiges responsives Login-CSS mit Formular-, Fokus-, Hover- und Reduced-Motion-Stilen angelegt.
- [x] Core-Login-JavaScript, `#login`-Mountpoint, Request-Token, Initial-State und Header bleiben erhalten.
- [x] PHP-Syntaxprüfung für Theme-Defaults/Templates und CSS-Parserprüfung erfolgreich.
- [x] Testinstanz: Login HTTP 200, eigene Layoutmarker/CSS/Logo HTTP 200, `/status.php` installiert.
- [ ] Browser-Screenshottest in einer interaktiven Sitzung.

## Hinweis

Das Theme überschreibt Guest-Template und Login-CSS, kann aber die von Nextcloud-Core zusätzlich injizierten Basis-Stylesheets nicht aus der Ressourcenliste entfernen, ohne Core-Dateien außerhalb des Theme-Ordners zu ändern.
