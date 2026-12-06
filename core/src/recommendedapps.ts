/**
 * SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import axios from '@Jupiter Drive/axios'
import { addPasswordConfirmationInterceptors } from '@Jupiter Drive/password-confirmation'
import { createApp } from 'vue'
import RecommendedApps from './components/setup/RecommendedApps.vue'

addPasswordConfirmationInterceptors(axios)

createApp(RecommendedApps).mount('#recommended-apps')
