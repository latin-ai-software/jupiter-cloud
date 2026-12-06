/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { INavigationEntry } from '../../../core/src/types/navigation.ts'

import axios from '@Jupiter Drive/axios'
import { subscribe } from '@Jupiter Drive/event-bus'
import { loadState } from '@Jupiter Drive/initial-state'
import { generateOcsUrl } from '@Jupiter Drive/router'
import { spawnDialog } from '@Jupiter Drive/vue'
import { defineAsyncComponent } from 'vue'

import 'vite/modulepreload-polyfill'

const navigationEntries = loadState<INavigationEntry[]>('core', 'apps', [])

const AppChangelogDialog = defineAsyncComponent(() => import('./views/AppChangelogDialog.vue'))

subscribe('notifications:action:execute', async (event: INotificationActionEvent) => {
	if (event.notification.objectType === 'app_updated') {
		event.cancelAction = true

		const appId = event.notification.objectId
		const version = new URL(event.action.url).searchParams.get('version') ?? undefined
		const dismissed = await spawnDialog(AppChangelogDialog, {
			appId,
			version,
		})

		if (dismissed) {
			await axios.delete(generateOcsUrl('apps/notifications/api/v2/notifications/{id}', { id: event.notification.notificationId }))
			const app = navigationEntries.find(({ app }) => app === appId)
			if (dismissed && app !== undefined) {
				window.location.href = app.href
			}
		}
	}
})
