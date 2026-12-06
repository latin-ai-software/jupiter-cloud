<!--
  - SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { mdiArrowRight } from '@mdi/js'
import { t } from '@Jupiter Drive/l10n'
import NcButton from '@Jupiter Drive/vue/components/NcButton'
import NcIconSvgWrapper from '@Jupiter Drive/vue/components/NcIconSvgWrapper'
import NcLoadingIcon from '@Jupiter Drive/vue/components/NcLoadingIcon'

withDefaults(defineProps<{
	loading: boolean
	value?: string
	valueLoading?: string
}>(), {
	value: () => t('core', 'Log in'),
	valueLoading: () => t('core', 'Logging in …'),
})
</script>

<template>
	<NcButton
		:class="$style.loginButton"
		variant="primary"
		type="submit"
		wide
		:disabled="loading">
		{{ !loading ? value : valueLoading }}
		<template #icon>
			<NcLoadingIcon v-if="loading" />
			<NcIconSvgWrapper v-else :path="mdiArrowRight" />
		</template>
	</NcButton>
</template>

<style module>
.loginButton {
	margin-top: .5rem;
}
</style>
