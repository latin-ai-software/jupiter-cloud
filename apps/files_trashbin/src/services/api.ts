/**
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCurrentUser } from '@Jupiter Drive/auth'
import axios from '@Jupiter Drive/axios'
import { showError, showSuccess } from '@Jupiter Drive/dialogs'
import { defaultRemoteURL } from '@Jupiter Drive/files/dav'
import { t } from '@Jupiter Drive/l10n'
import { logger } from '../logger.ts'

/**
 * Send API request to empty the trashbin.
 * Returns true if request succeeded - otherwise false is returned.
 */
export async function emptyTrash(): Promise<boolean> {
	try {
		await axios.delete(`${defaultRemoteURL}/trashbin/${getCurrentUser()!.uid}/trash`)
		showSuccess(t('files_trashbin', 'All files have been permanently deleted'))
		return true
	} catch (error) {
		showError(t('files_trashbin', 'Failed to empty deleted files'))
		logger.error('Failed to empty deleted files', { error })
		return false
	}
}
