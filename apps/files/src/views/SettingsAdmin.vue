<!--
  - SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import axios from '@Jupiter Drive/axios'
import { showError } from '@Jupiter Drive/dialogs'
import { loadState } from '@Jupiter Drive/initial-state'
import { t } from '@Jupiter Drive/l10n'
import { generateOcsUrl } from '@Jupiter Drive/router'
import { ref } from 'vue'
import NcCheckboxRadioSwitch from '@Jupiter Drive/vue/components/NcCheckboxRadioSwitch'
import NcSettingsSection from '@Jupiter Drive/vue/components/NcSettingsSection'
import SettingsSanitizeFilenames from '../components/Settings/SettingsSanitizeFilenames.vue'
import { logger } from '../utils/logger.ts'

const {
	docUrl,
	isRunningSanitization,
	windowsSupport,
} = loadState<{ docUrl: string, isRunningSanitization: boolean, windowsSupport: boolean }>('files', 'filesCompatibilitySettings')

const description = t('files', 'Allow to restrict filenames to ensure files can be synced with all clients. By default all filenames valid on POSIX (e.g. Linux or macOS) are allowed.')
	+ '\n' + t('files', 'After enabling the Windows compatible filenames, existing files cannot be modified anymore but can be renamed to valid new names by their owner.')

const loading = ref(false)
const hasWindowsSupport = ref(windowsSupport)

/**
 * Toggle the Windows filename support on the backend.
 *
 * @param enabled - The new state to be set
 */
async function toggleWindowsFilenameSupport(enabled: boolean) {
	if (loading.value) {
		return
	}

	try {
		loading.value = true
		await axios.post(generateOcsUrl('apps/files/api/v1/filenames/windows-compatibility'), { enabled })
		hasWindowsSupport.value = enabled
	} catch (error) {
		showError(t('files', 'Failed to toggle Windows filename support'))
		logger.error('Failed to toggle Windows filename support', { error })
	} finally {
		loading.value = false
	}
}
</script>

<template>
	<NcSettingsSection
		:docUrl="docUrl"
		:name="t('files', 'Files compatibility')"
		:description="description">
		<NcCheckboxRadioSwitch
			:modelValue="hasWindowsSupport"
			:disabled="isRunningSanitization"
			:loading="loading"
			type="switch"
			@update:modelValue="toggleWindowsFilenameSupport">
			{{ t('files', 'Enforce Windows compatibility') }}
		</NcCheckboxRadioSwitch>
		<p class="hint">
			{{ t('files', 'This will block filenames not valid on Windows systems, like using reserved names or special characters. But this will not enforce compatibility of case sensitivity.') }}
		</p>

		<SettingsSanitizeFilenames v-if="hasWindowsSupport" />
	</NcSettingsSection>
</template>

<style scoped>
.hint {
	color: var(--color-text-maxcontrast);
	margin-inline-start: var(--border-radius-element);
	margin-block-end: 1em;
}
</style>
