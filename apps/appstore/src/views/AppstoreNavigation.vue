<!--
  - SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { emit } from '@Jupiter Drive/event-bus'
import { loadState } from '@Jupiter Drive/initial-state'
import { t } from '@Jupiter Drive/l10n'
import { useHotKey } from '@Jupiter Drive/vue'
import { watchDebounced } from '@vueuse/core'
import { computed, ref, useTemplateRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import NcAppNavigation from '@Jupiter Drive/vue/components/NcAppNavigation'
import NcAppNavigationItem from '@Jupiter Drive/vue/components/NcAppNavigationItem'
import NcAppNavigationSearch from '@Jupiter Drive/vue/components/NcAppNavigationSearch'
import NcAppNavigationSpacer from '@Jupiter Drive/vue/components/NcAppNavigationSpacer'
import NcCounterBubble from '@Jupiter Drive/vue/components/NcCounterBubble'
import NcIconSvgWrapper from '@Jupiter Drive/vue/components/NcIconSvgWrapper'
import NcLoadingIcon from '@Jupiter Drive/vue/components/NcLoadingIcon'
import { APPSTORE_CATEGORY_ICONS, APPSTORE_CATEGORY_NAMES } from '../constants.ts'
import { useAppsStore } from '../store/apps.ts'
import { useUpdatesStore } from '../store/updates.ts'
import { useUserSettingsStore } from '../store/userSettings.ts'

const appstoreEnabled = loadState<boolean>('settings', 'appstoreEnabled', true)

const store = useAppsStore()
const updateStore = useUpdatesStore()
const userSettings = useUserSettingsStore()
const categories = computed(() => store.categories)
const categoriesLoading = computed(() => store.isLoadingCategories)

const route = useRoute()
const router = useRouter()

const searchElement = useTemplateRef('search')

useHotKey('f', () => {
	if (!searchElement.value?.$refs.inputElement) {
		emit('toggle-navigation', {
			open: true,
		})
		// open animation
		window.setTimeout(() => searchElement.value?.$refs.inputElement?.focus(), 400)
	}
	searchElement.value?.$refs.inputElement?.focus()
}, { ctrl: true, stop: true, prevent: true })

const search = ref('')
// initialize the search value from the query parameter on mount
watch(() => route.query.q, (newQuery) => {
	search.value = [newQuery || ''].flat()[0]!
}, { immediate: true })
// update the query parameter when the search value changes, debounced to avoid excessive updates
watchDebounced(search, (newValue, oldValue) => {
	if (newValue.trim() === oldValue.trim()) {
		return
	}

	if (router.currentRoute.value.name === 'apps-discover' || (router.currentRoute.value.name === 'apps-manage' && route.params.category === 'bundles')) {
		router.push({
			name: 'apps-search',
			query: {
				...route.query,
				q: newValue.trim() || undefined,
			},
		})
		return
	}

	router.replace({
		...route,
		query: {
			...route.query,
			q: newValue.trim() || undefined,
		},
	})
}, { debounce: 500 })

/**
 * Check if the current instance has a support subscription from the Jupiter Drive GmbH
 *
 * For customers of the Jupiter Drive GmbH the app level will be set to `300` for apps that are supported in their subscription
 */
const isSubscribed = computed(() => store.apps.find(({ level }) => level === 300) !== undefined)
</script>

<template>
	<!-- Categories & filters -->
	<NcAppNavigation :aria-label="t('appstore', 'Appstore categories')">
		<template #search>
			<NcAppNavigationSearch
				ref="search"
				v-model="search"
				:label="t('appstore', 'Search apps…')" />
		</template>
		<template #list>
			<NcAppNavigationItem
				v-if="appstoreEnabled"
				:to="{ name: 'apps-discover' }"
				:name="APPSTORE_CATEGORY_NAMES.discover">
				<template #icon>
					<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.discover" />
				</template>
			</NcAppNavigationItem>
			<NcAppNavigationItem
				:to="{ name: 'apps-manage', params: { category: 'installed' } }"
				:name="APPSTORE_CATEGORY_NAMES.installed">
				<template #icon>
					<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.installed" />
				</template>
			</NcAppNavigationItem>
			<NcAppNavigationItem
				:to="{ name: 'apps-manage', params: { category: 'enabled' } }"
				:name="APPSTORE_CATEGORY_NAMES.enabled">
				<template #icon>
					<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.enabled" />
				</template>
			</NcAppNavigationItem>
			<NcAppNavigationItem
				:to="{ name: 'apps-manage', params: { category: 'disabled' } }"
				:name="APPSTORE_CATEGORY_NAMES.disabled">
				<template #icon>
					<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.disabled" />
				</template>
			</NcAppNavigationItem>
			<NcAppNavigationItem
				v-if="updateStore.updateCount > 0"
				:to="{ name: 'apps-manage', params: { category: 'updates' } }"
				:name="APPSTORE_CATEGORY_NAMES.updates">
				<template #counter>
					<NcCounterBubble :count="updateStore.updateCount" />
				</template>
				<template #icon>
					<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.updates" />
				</template>
			</NcAppNavigationItem>
			<NcAppNavigationItem
				:to="{ name: 'apps-bundles' }"
				:name="APPSTORE_CATEGORY_NAMES.bundles">
				<template #icon>
					<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.bundles" />
				</template>
			</NcAppNavigationItem>

			<NcAppNavigationSpacer />

			<!-- App store categories -->
			<li v-if="appstoreEnabled && categoriesLoading" :class="$style.appstoreNavigation__categories_loading">
				<NcLoadingIcon :size="20" :name="t('appstore', 'Loading categories')" />
			</li>

			<template v-else-if="appstoreEnabled && !categoriesLoading">
				<NcAppNavigationItem
					v-if="isSubscribed"
					id="app-category-supported"
					:to="{ name: 'apps-category', params: { category: 'supported' }, query: userSettings.getQuery(true) }"
					:name="APPSTORE_CATEGORY_NAMES.supported">
					<template #icon>
						<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.supported" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					id="app-category-featured"
					:to="{ name: 'apps-category', params: { category: 'featured' }, query: userSettings.getQuery(true) }"
					:name="APPSTORE_CATEGORY_NAMES.featured">
					<template #icon>
						<NcIconSvgWrapper :path="APPSTORE_CATEGORY_ICONS.featured" />
					</template>
				</NcAppNavigationItem>

				<NcAppNavigationItem
					v-for="category in categories"
					:id="`app-category-${category.id}`"
					:key="category.id"
					:name="category.displayName"
					:to="{
						name: 'apps-category',
						params: { category: category.id },
						query: userSettings.getQuery(true),
					}">
					<template #icon>
						<NcIconSvgWrapper :path="category.icon" />
					</template>
				</NcAppNavigationItem>
			</template>
		</template>
	</NcAppNavigation>
</template>

<style module>
.appstoreNavigation__categories_loading {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
}
</style>
