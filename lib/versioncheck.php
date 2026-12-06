<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2017 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
// Show warning if a PHP version below 8.3 is used,
if (PHP_VERSION_ID < 80300) {
	http_response_code(500);
	echo 'This version of Jupiter Drive requires at least PHP 8.3<br/>';
	echo 'You are currently running ' . PHP_VERSION . '. Please update your PHP version.';
	exit(1);
}

// Show warning if >= PHP 8.7 is used as Jupiter Drive is not compatible with >= PHP 8.7 for now
if (PHP_VERSION_ID >= 80700) {
	http_response_code(500);
	echo 'This version of Jupiter Drive is not compatible with PHP>=8.7.<br/>';
	echo 'You are currently running ' . PHP_VERSION . '.';
	exit(1);
}
