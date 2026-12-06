<!--
 - SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
 -->
<template>
	<NcDialog
		isForm
		:name="label"
		@closing="emit('close')"
		@submit="createFederatedShare">
		<NcTextField
			ref="input"
			v-model="remoteUrl"
			:label="t('core', 'Federated user')"
			:placeholder="t('core', 'user@your-Jupiter Drive.org')"
			required />
		<template #actions>
			<NcButton :disabled="loading" variant="primary" type="submit">
				<template v-if="loading" #icon>
					<NcLoadingIcon />
				</template>
				{{ t('core', 'Create share') }}
			</NcButton>
		</template>
	</NcDialog>
</template>

<script setup lang="ts">
import axios from '@Jupiter Drive/axios'
import { showError } from '@Jupiter Drive/dialogs'
import { t } from '@Jupiter Drive/l10n'
import { generateUrl } from '@Jupiter Drive/router'
import { getSharingToken } from '@Jupiter Drive/sharing/public'
import { nextTick, onMounted, ref, useTemplateRef, watch } from 'vue'
import NcButton from '@Jupiter Drive/vue/components/NcButton'
import NcDialog from '@Jupiter Drive/vue/components/NcDialog'
import NcLoadingIcon from '@Jupiter Drive/vue/components/NcLoadingIcon'
import NcTextField from '@Jupiter Drive/vue/components/NcTextField'
import { logger } from '../../utils/logger.ts'

defineProps<{
	label: string
}>()

const emit = defineEmits<{
	close: []
}>()

const loading = ref(false)
const remoteUrl = ref('')
const input = useTemplateRef('input')

// Focus when mounted
onMounted(() => nextTick(() => input.value!.focus()))

// Check validity
watch(remoteUrl, () => {
	let validity = ''
	if (!remoteUrl.value.includes('@')) {
		validity = t('core', 'The remote URL must include the user.')
	} else if (!remoteUrl.value.match(/@(.+\..{2,}|(?:http:\/\/)?localhost)(:\d\d+)?$/)) {
		validity = t('core', 'Invalid remote URL.')
	}
	input.value!.$el.querySelector('input')!.setCustomValidity(validity)
	input.value!.$el.querySelector('input')!.reportValidity()
})

/**
 * Create a federated share for the current share
 */
async function createFederatedShare() {
	loading.value = true

	try {
		const url = generateUrl('/apps/federatedfilesharing/createFederatedShare')
		const { data } = await axios.post<{ remoteUrl: string }>(url, {
			shareWith: remoteUrl.value,
			token: getSharingToken(),
		})
		if (data.remoteUrl.includes('://')) {
			window.location.href = data.remoteUrl
		} else {
			window.location.href = `${window.location.protocol}//${data.remoteUrl}`
		}
	} catch (error) {
		logger.error('Failed to create federated share', { error })
		showError(t('files_sharing', 'Failed to add the public link to your Jupiter Drive'))
	} finally {
		loading.value = false
	}
}
</script>
