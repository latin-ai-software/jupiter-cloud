<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2017 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
$CONFIG = [
	'memcache.local' => '\\OC\\Memcache\\Redis',
	'memcache.distributed' => '\\OC\\Memcache\\Redis',
	'memcache.locking' => '\\OC\\Memcache\\Redis',
	'redis' => [
		'host' => 'localhost',
		'port' => 6379,
		'timeout' => 0,
	],
];
