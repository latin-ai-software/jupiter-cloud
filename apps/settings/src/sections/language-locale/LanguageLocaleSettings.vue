<!--
  - SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { translate as t } from '@Jupiter Drive/l10n'
import NcSettingsSection from '@Jupiter Drive/vue/components/NcSettingsSection'
import SettingsColumn from '../../components/SettingsColumn.vue'
import FirstDayOfWeekSection from './components/FirstDayOfWeekSection.vue'
import LanguageSection from './components/LanguageSection.vue'
import LocaleSection from './components/LocaleSection.vue'
import TimezoneSection from './components/TimezoneSection.vue'
</script>

<template>
	<SettingsColumn class="language-locale-settings">
		<NcSettingsSection :name="t('settings', 'Language & locale')">
			<LanguageSection />
			<LocaleSection />
			<FirstDayOfWeekSection />
			<TimezoneSection />
		</NcSettingsSection>
	</SettingsColumn>
</template>
