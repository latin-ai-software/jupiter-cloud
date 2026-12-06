/**
 * SPDX-FileCopyrightText: 2023 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { INode } from '@Jupiter Drive/files'

import { spawnDialog } from '@Jupiter Drive/vue'
import SetCustomReminderModal from '../components/SetCustomReminderModal.vue'

/**
 * @param node - The file or folder node to set the custom reminder for
 */
export async function pickCustomDate(node: INode): Promise<void> {
	await spawnDialog(SetCustomReminderModal, {
		node,
	})
}
