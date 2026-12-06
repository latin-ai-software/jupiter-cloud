<?php
/**
 * SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * @var \OCP\IL10N $l
 */
?>
<!DOCTYPE html>
<html class="ng-csp jc-guest" data-placeholder-focus="false" lang="<?php p($_['language']); ?>" data-locale="<?php p($_['locale']); ?>" translate="no">
<head
<?php if (!empty($_['user_uid'])) { ?>
	data-user="<?php p($_['user_uid']); ?>" data-user-displayname="<?php p($_['user_displayname']); ?>"
<?php } ?>
	data-requesttoken="<?php p($_['requesttoken']); ?>">
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0">
	<meta name="theme-color" content="#f3f6f9">
	<meta name="csp-nonce" nonce="<?php p($_['cspNonce']); ?>">
	<title><?php p(!empty($_['pageTitle']) ? $_['pageTitle'] . ' · ' . $theme->getTitle() : $theme->getTitle()); ?></title>
	<link rel="icon" href="/themes/jupitercloud/core/img/favicon.svg" type="image/svg+xml">
	<link rel="stylesheet" href="/themes/jupitercloud/core/css/login-enterprise.css?v=20261205-5">
	<?php emit_script_loading_tags($_); ?>
	<?php print_unescaped($_['headers']); ?>
</head>
<body id="<?php p($_['bodyid']); ?>" data-themes="<?php p(join(',', $_['enabledThemes'])); ?>">
	<?php include 'layout.noscript.warning.php'; ?>
	<?php include 'layout.initial-state.php'; ?>
	<?php print_unescaped($_['content']); ?>
</body>
</html>
