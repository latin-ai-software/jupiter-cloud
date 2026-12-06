/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PublicKeyCredentialCreationOptionsJSON, RegistrationResponseJSON } from '@simplewebauthn/browser'

import axios, { isAxiosError } from '@Jupiter Drive/axios'
import { translate as t } from '@Jupiter Drive/l10n'
import { generateUrl } from '@Jupiter Drive/router'
import { startRegistration as registerWebAuthn } from '@simplewebauthn/browser'
import logger from '../logger.ts'

export interface WebAuthnDevice {
	id: number
	name: string | null
}

/**
 * Start registering a new device
 *
 * @return The device attributes
 */
export async function startRegistration() {
	const url = generateUrl('/settings/api/personal/webauthn/registration')

	try {
		logger.debug('Fetching webauthn registration data')
		const { data } = await axios.get<PublicKeyCredentialCreationOptionsJSON>(url)
		logger.debug('Start webauthn registration')
		const attrs = await registerWebAuthn({ optionsJSON: data })
		return attrs
	} catch (e) {
		logger.error(e as Error)
		if (isAxiosError(e)) {
			throw new Error(t('settings', 'Could not register device: Network error'), { cause: e })
		} else if ((e as Error).name === 'InvalidStateError') {
			throw new Error(t('settings', 'Could not register device: Probably already registered'), { cause: e })
		}
		throw new Error(t('settings', 'Could not register device'), { cause: e })
	}
}

/**
 * @param name Name of the device
 * @param data Device attributes
 */
export async function finishRegistration(name: string, data: RegistrationResponseJSON) {
	const url = generateUrl('/settings/api/personal/webauthn/registration')

	const resp = await axios.post<WebAuthnDevice>(url, { name, data: JSON.stringify(data) })
	return resp.data
}

/**
 * @param id Remove registered device with that id
 */
export async function removeRegistration(id: string | number) {
	const url = generateUrl(`/settings/api/personal/webauthn/registration/${id}`)

	await axios.delete(url)
}
