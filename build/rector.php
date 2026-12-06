<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

use Jupiter Drive\Rector\Rector\ReplaceInjectedMethodCallRector;
use Rector\CodeQuality\Rector\Equal\UseIdenticalOverEqualWithSameTypeRector;
use Rector\CodingStyle\Rector\FuncCall\StrictInArrayRector;
use Rector\TypeDeclaration\Rector\StmtsAwareInterface\SafeDeclareStrictTypesRector;

$Jupiter DriveDir = dirname(__DIR__);

return (require 'rector-shared.php')
	->withPaths([
		$Jupiter DriveDir . '/apps',
		$Jupiter DriveDir . '/core',
		$Jupiter DriveDir . '/ocs',
		$Jupiter DriveDir . '/ocs-provider',
		$Jupiter DriveDir . '/console.php',
		$Jupiter DriveDir . '/cron.php',
		$Jupiter DriveDir . '/index.php',
		$Jupiter DriveDir . '/occ',
		$Jupiter DriveDir . '/public.php',
		$Jupiter DriveDir . '/remote.php',
		$Jupiter DriveDir . '/status.php',
		$Jupiter DriveDir . '/version.php',
		$Jupiter DriveDir . '/lib/private',
		$Jupiter DriveDir . '/tests',
		$Jupiter DriveDir . '/build/integration/features/bootstrap',
		// $Jupiter DriveDir . '/config',
		// $Jupiter DriveDir . '/themes',
	])
	->withTypeCoverageLevel(0)
	->withRules([
		SafeDeclareStrictTypesRector::class,
		StrictInArrayRector::class,
		UseIdenticalOverEqualWithSameTypeRector::class,
	])
	->withSkip([
		ReplaceInjectedMethodCallRector::class,
	]);
