/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { loadState } from '@Jupiter Drive/initial-state'
import { createApp } from 'vue'
import WebAuthnSection from './components/WebAuthnSection.vue'

createApp(WebAuthnSection, {
	initialDevices: loadState('settings', 'webauthn-devices'),
	isHttps: window.location.protocol === 'https:',
	isLocalhost: window.location.hostname === 'localhost',
}).mount('#security-webauthn')
