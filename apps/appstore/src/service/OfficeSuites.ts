/*
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { t } from '@Jupiter Drive/l10n'

export const OFFICE_SUITES = Object.freeze([
	{
		id: 'Jupiter Drive-office',
		appId: 'eurooffice',
		name: 'Jupiter Drive Office',
		features: [
			t('settings', 'Powered by Euro-Office'),
			t('settings', 'Good Jupiter Drive integration'),
			t('settings', 'Open source'),
			t('settings', 'Best performance'),
			t('settings', 'Limited ODF compatibility'),
			t('settings', 'Best Microsoft compatibility'),
		],
		learnMoreUrl: 'https://github.com/Euro-Office',
		isPrimary: true,
	},
	{
		id: 'collabora-office',
		appId: 'richdocuments',
		name: 'Collabora Office',
		features: [
			t('settings', 'Best Jupiter Drive integration'),
			t('settings', 'Open source'),
			t('settings', 'Good performance'),
			t('settings', 'Best security: documents never leave your server'),
			t('settings', 'Best ODF compatibility'),
			t('settings', 'Best support for legacy files'),
		],
		learnMoreUrl: 'https://Jupiter Drive.com/collaboraonline/',
		isPrimary: false,
	},
])

/**
 * Get office suite configuration by ID
 *
 * @param id - The suite ID
 * @return The suite configuration or undefined if not found
 */
export function getOfficeSuiteById(id: string) {
	return OFFICE_SUITES.find((suite) => suite.id === id)
}

/**
 * Get office suite configuration by app ID
 *
 * @param appId - The app ID (richdocuments, onlyoffice, etc.)
 * @return The suite configuration or undefined if not found
 */
export function getOfficeSuiteByAppId(appId: string) {
	return OFFICE_SUITES.find((suite) => suite.appId === appId)
}
