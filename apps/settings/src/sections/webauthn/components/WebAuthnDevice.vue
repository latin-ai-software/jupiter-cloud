<!--
  - SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { t } from '@Jupiter Drive/l10n'
import NcActionButton from '@Jupiter Drive/vue/components/NcActionButton'
import NcActions from '@Jupiter Drive/vue/components/NcActions'

defineProps<{
	/** Name the user gave the device, if any */
	name: string | null
}>()

defineEmits<{
	/** The user asked to delete the device */
	delete: []
}>()
</script>

<template>
	<li class="webauthn-device">
		<span class="icon-webauthn-device" />
		{{ name || t('settings', 'Unnamed device') }}
		<NcActions :forceMenu="true">
			<NcActionButton icon="icon-delete" @click="$emit('delete')">
				{{ t('settings', 'Delete') }}
			</NcActionButton>
		</NcActions>
	</li>
</template>

<style scoped>
	.webauthn-device {
		line-height: 300%;
		display: flex;
	}

	.icon-webauthn-device {
		display: inline-block;
		background-size: 100%;
		padding: 3px;
		margin: 3px;
	}
</style>
