<?php
/**
 * SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * @var \OCP\IL10N $l
 */
\OCP\Util::addScript('core', 'login', 'core');
\OCP\Util::addStyle('core', 'login-enterprise');
?>
<main class="jc-login">
	<a class="jc-login__brand" href="/" aria-label="Jupiter Cloud">
		<img class="jc-login__logo" src="/themes/jupitercloud/core/img/logo.svg" alt="Jupiter Cloud">
	</a>
	<section class="jc-login__panel" aria-label="Jupiter Cloud login">
		<div class="jc-login__mount"><div id="login"></div></div>
	</section>
</main>
