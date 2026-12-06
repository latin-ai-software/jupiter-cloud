<?php
/**
 * SPDX-FileCopyrightText: 2017 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

if ($_['passwordChangeSupported']) {
	\OCP\Util::addScript('settings', 'personal-password');
	\OCP\Util::addStyle('settings', 'personal-password');
}
?>
<div id="security-password"></div>
