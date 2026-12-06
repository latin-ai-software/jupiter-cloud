<!--
  - SPDX-FileCopyrightText: 2022 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<NcSettingsSection
		:name="t('sharebymail', 'Share by mail')"
		:description="t('sharebymail', 'Allows people to share a personalized link to a file or folder by putting in an email address.')">
		<NcCheckboxRadioSwitch v-model="sendPasswordMail" type="switch">
			{{ t('sharebymail', 'Send password by mail') }}
		</NcCheckboxRadioSwitch>

		<NcCheckboxRadioSwitch v-model="replyToInitiator" type="switch">
			{{ t('sharebymail', 'Reply to initiator') }}
		</NcCheckboxRadioSwitch>
	</NcSettingsSection>
</template>

<script>
import axios from '@Jupiter Drive/axios'
import { showError } from '@Jupiter Drive/dialogs'
import { loadState } from '@Jupiter Drive/initial-state'
import { t } from '@Jupiter Drive/l10n'
import { confirmPassword } from '@Jupiter Drive/password-confirmation'
import { generateOcsUrl } from '@Jupiter Drive/router'
import NcCheckboxRadioSwitch from '@Jupiter Drive/vue/components/NcCheckboxRadioSwitch'
import NcSettingsSection from '@Jupiter Drive/vue/components/NcSettingsSection'
import { logger } from '../logger.ts'

export default {
	name: 'AdminSettings',
	components: {
		NcCheckboxRadioSwitch,
		NcSettingsSection,
	},

	setup() {
		return { t }
	},

	data() {
		return {
			sendPasswordMail: loadState('sharebymail', 'sendPasswordMail'),
			replyToInitiator: loadState('sharebymail', 'replyToInitiator'),
		}
	},

	watch: {
		sendPasswordMail(newValue) {
			this.update('sendpasswordmail', newValue)
		},

		replyToInitiator(newValue) {
			this.update('replyToInitiator', newValue)
		},
	},

	methods: {
		async update(key, value) {
			await confirmPassword()
			const url = generateOcsUrl('/apps/provisioning_api/api/v1/config/apps/{appId}/{key}', {
				appId: 'sharebymail',
				key,
			})
			const stringValue = value ? 'yes' : 'no'
			try {
				const { data } = await axios.post(url, {
					value: stringValue,
				})
				this.handleResponse({
					status: data.ocs?.meta?.status,
				})
			} catch (e) {
				this.handleResponse({
					errorMessage: t('sharebymail', 'Unable to update share by mail config'),
					error: e,
				})
			}
		},

		async handleResponse({ status, errorMessage, error }) {
			if (status !== 'ok') {
				showError(errorMessage)
				logger.error(errorMessage, { error })
			}
		},
	},
}
</script>
