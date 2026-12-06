<?php

/**
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

use Rector\DeadCode\Rector\ClassMethod\RemoveDuplicatedReturnSelfDocblockRector;
use Rector\DeadCode\Rector\ClassMethod\RemoveReturnTagIncompatibleWithNativeTypeRector;
use Rector\Php81\Rector\Property\ReadOnlyPropertyRector;
use Rector\Php82\Rector\Class_\ReadOnlyClassRector;
use Rector\PHPUnit\CodeQuality\Rector\Class_\AddSeeTestAnnotationRector;

$Jupiter DriveDir = dirname(__DIR__);

return (require __DIR__ . '/rector-shared.php')
	->withPaths([
		$Jupiter DriveDir . '/build/rector-strict.php',
		$Jupiter DriveDir . '/core/BackgroundJobs/ExpirePreviewsJob.php',
		$Jupiter DriveDir . '/lib/public/IContainer.php',
		$Jupiter DriveDir . '/apps/appstore',
		$Jupiter DriveDir . '/apps/dav/lib/Connector/Sabre/Node.php',
		$Jupiter DriveDir . '/apps/files_versions/lib/Versions/IMetadataVersion.php',
		$Jupiter DriveDir . '/lib/private/Settings/AuthorizedGroup.php',
		$Jupiter DriveDir . '/lib/private/Settings/AuthorizedGroupMapper.php',
		$Jupiter DriveDir . '/apps/settings/lib/Service/AuthorizedGroupService.php',
		$Jupiter DriveDir . '/lib/private/Files/Storage/Storage.php',
		$Jupiter DriveDir . '/lib/private/Files/Cache/Storage.php',
		$Jupiter DriveDir . '/lib/private/Files/Cache/StorageGlobal.php',
		$Jupiter DriveDir . '/lib/private/Files/Storage/Wrapper/Wrapper.php',
		$Jupiter DriveDir . '/build/psalm/ITypedQueryBuilderTest.php',
		$Jupiter DriveDir . '/lib/private/DB/QueryBuilder/TypedQueryBuilder.php',
		$Jupiter DriveDir . '/lib/public/DB/QueryBuilder/ITypedQueryBuilder.php',
		$Jupiter DriveDir . '/lib/public/Interaction',
		$Jupiter DriveDir . '/tests/lib/Interaction',
		$Jupiter DriveDir . '/apps/files/lib/Listener/RestrictInteractionListener.php',
		$Jupiter DriveDir . '/apps/files/tests/Listener/RestrictInteractionListenerTest.php',
		$Jupiter DriveDir . '/apps/files_sharing/lib/Listener/RestrictInteractionListener.php',
		$Jupiter DriveDir . '/apps/files_sharing/tests/Listener/RestrictInteractionListenerTest.php',
		$Jupiter DriveDir . '/core/Listener/RestrictInteractionListener.php',
		$Jupiter DriveDir . '/tests/Core/Listener/RestrictInteractionListenerTest.php',
		$Jupiter DriveDir . '/lib/unstable/Sharing',
		$Jupiter DriveDir . '/lib/private/Sharing',
		$Jupiter DriveDir . '/tests/lib/Sharing',
		$Jupiter DriveDir . '/apps/sharing',
		$Jupiter DriveDir . '/core/Sharing',
		$Jupiter DriveDir . '/tests/Core/Sharing',
		$Jupiter DriveDir . '/apps/files/lib/Sharing',
		$Jupiter DriveDir . '/apps/files/tests/Sharing',
		$Jupiter DriveDir . '/lib/public/AppFramework/ORM',
		$Jupiter DriveDir . '/lib/private/AppFramework/ORM',
		$Jupiter DriveDir . '/apps/oauth2',
		$Jupiter DriveDir . '/apps/files/lib/Db/OpenLocalEditor.php',
		$Jupiter DriveDir . '/apps/files/lib/Db/OpenLocalEditorMapper.php',
		$Jupiter DriveDir . '/apps/files/lib/Controller/OpenLocalEditorController.php',
		$Jupiter DriveDir . '/apps/files/tests/Db/OpenLocalEditorMapperTest.php',
		$Jupiter DriveDir . '/apps/files/lib/Db/TransferOwnership.php',
		$Jupiter DriveDir . '/apps/files/lib/Db/TransferOwnershipMapper.php',
		$Jupiter DriveDir . '/apps/files/lib/Controller/TransferOwnershipController.php',
		$Jupiter DriveDir . '/apps/files/lib/BackgroundJob/TransferOwnership.php',
		$Jupiter DriveDir . '/apps/files/lib/Notification/Notifier.php',
		$Jupiter DriveDir . '/apps/files/tests/Db/TransferOwnershipMapperTest.php',
		$Jupiter DriveDir . '/lib/public/SystemReport',
		$Jupiter DriveDir . '/lib/private/SystemReport',
		$Jupiter DriveDir . '/tests/lib/SystemReport',
	])
	->withAutoloadPaths([
		// ensure rector properly autoload the public interfaces
		$Jupiter DriveDir . '/lib/public',
	])
	->withPreparedSets(
		deadCode: true,
		codeQuality: true,
		codingStyle: true,
		typeDeclarations: true,
		typeDeclarationDocblocks: true,
		privatization: true,
		instanceOf: true,
		earlyReturn: true,
		rectorPreset: true,
		phpunitCodeQuality: true,
		doctrineCodeQuality: true,
		symfonyCodeQuality: true,
		symfonyConfigs: true,
	)->withPhpSets(
		php83: true,
	)->withSkip([
		AddSeeTestAnnotationRector::class,
		ReadOnlyPropertyRector::class => [
			$Jupiter DriveDir . '/core/Listener/RestrictInteractionListener.php',
			$Jupiter DriveDir . '/apps/files_sharing/lib/Listener/RestrictInteractionListener.php',
		],
		ReadOnlyClassRector::class => [
			$Jupiter DriveDir . '/core/Listener/RestrictInteractionListener.php',
			$Jupiter DriveDir . '/apps/files_sharing/lib/Listener/RestrictInteractionListener.php',
		],
		RemoveReturnTagIncompatibleWithNativeTypeRector::class => [
			$Jupiter DriveDir . '/lib/unstable/Sharing/Property/ISharePropertyType.php',
			$Jupiter DriveDir . '/lib/unstable/Sharing/Property/ShareProperty.php',
		],
		// `@return $this` is more specific than the native `: self` on a
		// non-final type; removing it breaks psalm's
		// LessSpecificImplementedReturnType check (psalm-strict).
		RemoveDuplicatedReturnSelfDocblockRector::class,
	]);
