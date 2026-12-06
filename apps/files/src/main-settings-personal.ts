/**
 * SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { t } from '@Jupiter Drive/l10n'
import { createApp } from 'vue'
import PersonalSettings from './components/PersonalSettings.vue'

import 'vite/modulepreload-polyfill'

const app = createApp(PersonalSettings)
app.config.globalProperties.t = t
app.mount('#files-personal-settings')
