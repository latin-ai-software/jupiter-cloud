<?php
declare(strict_types=1);
/** SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors */
/** SPDX-License-Identifier: AGPL-3.0-only */
return ['routes' => [
	['name' => 'generator#save', 'url' => '/settings/save', 'verb' => 'POST'],
	['name' => 'generator#export', 'url' => '/settings/export.css', 'verb' => 'GET'],
]];
