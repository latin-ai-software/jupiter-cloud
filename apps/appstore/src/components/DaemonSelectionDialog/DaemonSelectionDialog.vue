<!--
  - SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import type { IAppstoreExApp, IDeployDaemon } from '../../apps.d.ts'

import { mdiFormatListBulleted } from '@mdi/js'
import { t } from '@Jupiter Drive/l10n'
import { generateUrl } from '@Jupiter Drive/router'
import NcButton from '@Jupiter Drive/vue/components/NcButton'
import NcDialog from '@Jupiter Drive/vue/components/NcDialog'
import NcEmptyContent from '@Jupiter Drive/vue/components/NcEmptyContent'
import NcIconSvgWrapper from '@Jupiter Drive/vue/components/NcIconSvgWrapper'
import DaemonSelectionDialogList from './DaemonSelectionDialogList.vue'
import { useExAppsStore } from '../../store/exApps.ts'

defineProps<{
	/**
	 * The app to enable
	 */
	app: IAppstoreExApp
}>()

defineEmits<{
	close: [daemon?: IDeployDaemon]
}>()

const store = useExAppsStore()
const appApiAdminPage = generateUrl('/settings/admin/app_api')
</script>

<template>
	<NcDialog
		:name="t('appstore', 'Choose Deploy Daemon for {appName}', { appName: app.name })"
		size="normal"
		@update:open="$event || $emit('close')">
		<NcEmptyContent
			v-if="store.dockerDaemons.length === 0"
			class="daemon-selection-list__empty-content"
			:name="t('appstore', 'No Deploy daemons configured')"
			:description="t('appstore', 'Register a custom one or setup from available templates')">
			<template #icon>
				<NcIconSvgWrapper :path="mdiFormatListBulleted" />
			</template>
			<template #action>
				<NcButton :href="appApiAdminPage">
					{{ t('appstore', 'Manage Deploy daemons') }}
				</NcButton>
			</template>
		</NcEmptyContent>

		<DaemonSelectionDialogList
			v-else
			:app="app"
			@selected="$emit('close', $event)" />
	</NcDialog>
</template>
