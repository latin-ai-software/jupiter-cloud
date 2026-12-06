/**
 * SPDX-FileCopyrightText: 2016 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { createApp } from 'vue'
import App from './App.vue'

document.addEventListener('DOMContentLoaded', function() {
	if (!OCA.Dashboard) {
		return
	}

	OCA.Dashboard.registerStatus('weather', (el) => {
		const app = createApp(App)
		app.mixin({ methods: { t, n } })
		return app.mount(el)
	})
})
