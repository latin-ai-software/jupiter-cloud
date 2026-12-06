<!-- SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors -->
<!-- SPDX-License-Identifier: AGPL-3.0-only -->

# Jupiter Cloud Login

Die Loginansicht überschreibt ausschließlich innerhalb des Themes `core/templates/layout.guest.php` und `core/templates/login.php`. Das vorhandene Core-Login-JavaScript und sein `#login`-Mount bleiben erhalten; Authentifizierung, CSRF-Token, Header und Initial-State werden weiterhin von Nextcloud geliefert.

Das separate Stylesheet `core/css/login-enterprise.css` gestaltet Hintergrund, Login-Karte, Felder und Aktionen responsiv und setzt sich für diese Elemente über die Nextcloud-Basisstile hinweg. Nextcloud hängt seine Basis-CSS-Ressourcen weiterhin an den Gast-Request; sie werden durch die Theme-API nicht entfernbar, ohne Core-Dateien außerhalb des Themes zu ändern. Theme-Aktivierung in der bestehenden Testinstanz:

```sh
php occ config:system:set theme --value=jupitercloud
```

Weitere app-spezifische Vue-Seiten laden weiterhin ihre eigenen Stylesheets; Anpassungen dafür gehören nicht zu diesem Login-Theming-Auftrag.
