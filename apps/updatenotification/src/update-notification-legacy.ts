/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { showInfo } from '@Jupiter Drive/dialogs'
import { loadState } from '@Jupiter Drive/initial-state'
import { t } from '@Jupiter Drive/l10n'

interface IUpdateNotificationState {
	updateLink: string
	updateVersion: string
}

/**
 * This only gets loaded if an update is available and the notifications app is not enabled for the user.
 */
window.addEventListener('DOMContentLoaded', function() {
	const { updateLink, updateVersion } = loadState<IUpdateNotificationState>('updatenotification', 'updateState')
	const text = t('core', '{version} is available. Get more information on how to update.', { version: updateVersion })

	// On click open the update link in a new tab
	showInfo(text, { onClick: () => window.open(updateLink, '_blank') })
})
