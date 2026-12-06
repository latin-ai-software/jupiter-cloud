<!--
 - SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import type { ISettingsSection } from './SettingsNavigationItem.vue'

import { loadState } from '@Jupiter Drive/initial-state'
import { t } from '@Jupiter Drive/l10n'
import NcAppNavigation from '@Jupiter Drive/vue/components/NcAppNavigation'
import NcAppNavigationCaption from '@Jupiter Drive/vue/components/NcAppNavigationCaption'
import NcAppNavigationList from '@Jupiter Drive/vue/components/NcAppNavigationList'
import SettingsNavigationItem from './SettingsNavigationItem.vue'

const {
	personal: personalSections,
	admin: adminSections,
} = loadState<{ admin: ISettingsSection[], personal: ISettingsSection[] }>('settings', 'sections')
const hasAdminSections = adminSections.length > 0
</script>

<template>
	<NcAppNavigation :ariaLabel="t('settings', 'Settings')">
		<NcAppNavigationCaption
			headingId="settings-personal_section_heading"
			isHeading
			:name="t('settings', 'Personal')" />
		<NcAppNavigationList aria-labelledby="settings-personal_section_heading">
			<SettingsNavigationItem
				v-for="section in personalSections"
				:key="'personal-section--' + section.id"
				:section="section"
				type="personal" />
		</NcAppNavigationList>

		<template v-if="hasAdminSections">
			<NcAppNavigationCaption
				headingId="settings-admin_section_heading"
				isHeading
				:name="t('settings', 'Administration')" />
			<NcAppNavigationList aria-labelledby="settings-admin_section_heading">
				<SettingsNavigationItem
					v-for="section in adminSections"
					:key="'admin-section--' + section.id"
					:section="section"
					type="admin" />
			</NcAppNavigationList>
		</template>
	</NcAppNavigation>
</template>
