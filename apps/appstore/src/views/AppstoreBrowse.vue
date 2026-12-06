<!--
  - SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { t } from '@Jupiter Drive/l10n'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NcButton from '@Jupiter Drive/vue/components/NcButton'
import NcEmptyContent from '@Jupiter Drive/vue/components/NcEmptyContent'
import NcLoadingIcon from '@Jupiter Drive/vue/components/NcLoadingIcon'
import AppGrid from '../components/AppGrid/AppGrid.vue'
import OfficeSuiteSwitcher from '../components/AppstoreBrowse/OfficeSuiteSwitcher.vue'
import AppTable from '../components/AppTable/AppTable.vue'
import AppToolbar from '../components/AppToolbar.vue'
import { useFilteredApps } from '../composables/useFilteredApps.ts'
import { useAppsStore } from '../store/apps.ts'
import { useUserSettingsStore } from '../store/userSettings.ts'

const route = useRoute()
const store = useAppsStore()
const userSettings = useUserSettingsStore()

const currentCategory = computed(() => route.params!.category as string)
const apps = computed(() => {
	if (currentCategory.value === 'featured') {
		return store.apps.filter((app) => app.level === 200)
	} else if (currentCategory.value === 'supported') {
		return store.apps.filter((app) => app.level === 300)
	}
	return store.getAppsByCategory(currentCategory.value)
})

const visibleApps = useFilteredApps(apps)
</script>

<template>
	<AppToolbar />

	<!-- Apps list -->
	<NcEmptyContent
		v-if="store.isLoadingApps"
		:name="t('appstore', 'Loading app list')">
		<template #icon>
			<NcLoadingIcon :size="64" />
		</template>
	</NcEmptyContent>

	<template v-else>
		<OfficeSuiteSwitcher v-if="currentCategory === 'office'" />

		<component
			:is="userSettings.isGridView ? AppGrid : AppTable"
			v-if="visibleApps.length"
			:class="$style.appstoreBrowse"
			:apps="visibleApps" />
		<NcEmptyContent
			v-else
			:name="t('appstore', 'No matching apps found')">
			<template #action>
				<NcButton variant="primary" @click="$router.push({ query: $route.query, name: 'apps-search' })">
					{{ t('appstore', 'Search everywhere') }}
				</NcButton>
			</template>
		</NcEmptyContent>
	</template>
</template>

<style module>
.appstoreBrowse {
	margin-bottom: var(--body-container-margin);
}
</style>
