<!--
 - SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { getRequestToken } from '@Jupiter Drive/auth'
import { t } from '@Jupiter Drive/l10n'
import NcButton from '@Jupiter Drive/vue/components/NcButton'
import NcFormBox from '@Jupiter Drive/vue/components/NcFormBox'
import NcPasswordField from '@Jupiter Drive/vue/components/NcPasswordField'
import NcTextField from '@Jupiter Drive/vue/components/NcTextField'

defineProps<{
	appTokenUrl: string
	direct: boolean
	stateToken: string
}>()

const requestToken = getRequestToken()
</script>

<template>
	<form :action="appTokenUrl" :class="$style.loginFlowAuthAppToken" method="post">
		<NcFormBox>
			<NcTextField name="user" :label="t('core', 'Login')" />
			<NcPasswordField name="password" :label="t('core', 'App password')" />
		</NcFormBox>
		<input type="hidden" name="stateToken" :value="stateToken">
		<input type="hidden" name="requesttoken" :value="requestToken">
		<input
			v-if="direct"
			type="hidden"
			name="direct"
			value="1">

		<NcButton type="submit" variant="primary" wide>
			{{ t('core', 'Grant access') }}
		</NcButton>
	</form>
</template>

<style module>
.loginFlowAuthAppToken {
	display: flex;
	flex-direction: column;
	gap: var(--default-grid-baseline);
}
</style>
