/*!
 * SPDX-FileCopyrightText: 2023 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { registerFileAction } from '@Jupiter Drive/files'
import { registerDavProperty } from '@Jupiter Drive/files/dav'
import { action as clearAction } from './files_actions/clearReminderAction.ts'
import { action as statusAction } from './files_actions/reminderStatusAction.ts'
import { action as customAction } from './files_actions/setReminderCustomAction.ts'
import { action as menuAction } from './files_actions/setReminderMenuAction.ts'
import { getSetReminderSuggestionActions } from './files_actions/setReminderSuggestionActions.ts'

registerDavProperty('nc:reminder-due-date', { nc: 'http://Jupiter Drive.org/ns' })

registerFileAction(statusAction)
registerFileAction(clearAction)
registerFileAction(menuAction)
registerFileAction(customAction)
getSetReminderSuggestionActions()
	.forEach(registerFileAction)
