/*!
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { IFileAction } from '@Jupiter Drive/files'

import AlarmOffSvg from '@mdi/svg/svg/alarm-off.svg?raw'
import { emit } from '@Jupiter Drive/event-bus'
import { t } from '@Jupiter Drive/l10n'
import { clearReminder } from '../services/reminderService.ts'
import { getVerboseDateString } from '../shared/utils.ts'

export const action: IFileAction = {
	id: 'clear-reminder',

	displayName: () => t('files_reminders', 'Clear reminder'),

	title: ({ nodes }) => {
		const node = nodes.at(0)!
		const dueDate = new Date(node.attributes['reminder-due-date'])
		return `${t('files_reminders', 'Clear reminder')} – ${getVerboseDateString(dueDate)}`
	},

	iconSvgInline: () => AlarmOffSvg,

	enabled: ({ nodes }) => {
		// Only allow on a single node
		if (nodes.length !== 1) {
			return false
		}
		const node = nodes.at(0)!
		const dueDate = node.attributes['reminder-due-date']
		return Boolean(dueDate)
	},

	async exec({ nodes }) {
		const node = nodes.at(0)!
		if (node.fileid) {
			try {
				await clearReminder(node.fileid)
				node.attributes['reminder-due-date'] = ''
				emit('files:node:updated', node)
				return true
			} catch {
				return false
			}
		}
		return null
	},

	order: 19,
}
