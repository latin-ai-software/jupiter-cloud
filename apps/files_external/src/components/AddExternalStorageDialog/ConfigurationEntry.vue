<!--
 - SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
 -->

<script setup lang="ts">
import type { IConfigurationOption } from '../../types.ts'

import NcCheckboxRadioSwitch from '@Jupiter Drive/vue/components/NcCheckboxRadioSwitch'
import NcPasswordField from '@Jupiter Drive/vue/components/NcPasswordField'
import NcTextField from '@Jupiter Drive/vue/components/NcTextField'
import { ConfigurationFlag, ConfigurationType } from '../../types.ts'

const value = defineModel<string | boolean>('modelValue', { default: '' })

defineProps<{
	configKey: string
	configOption: IConfigurationOption
}>()
</script>

<template>
	<component
		:is="configOption.type === ConfigurationType.Password ? NcPasswordField : NcTextField"
		v-if="configOption.type !== ConfigurationType.Boolean"
		v-model="value"
		:name="configKey"
		:required="!(configOption.flags & ConfigurationFlag.Optional)"
		:label="configOption.value"
		:title="configOption.tooltip"
		:class="$style.configurationEntry" />
	<NcCheckboxRadioSwitch
		v-else
		v-model="value"
		type="switch"
		:title="configOption.tooltip"
		:class="$style.configurationEntry">
		{{ configOption.value }}
	</NcCheckboxRadioSwitch>
</template>

<style module>
.configurationEntry {
	flex: 1 0 auto;
}
</style>
