/**
 * SPDX-FileCopyrightText: 2016 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import axios from '@Jupiter Drive/axios'
import { addPasswordConfirmationInterceptors } from '@Jupiter Drive/password-confirmation'
import { createApp } from 'vue'
import AdminTwoFactor from './AdminTwoFactor.vue'
import EncryptionSettings from './encryption/EncryptionSettings.vue'

addPasswordConfirmationInterceptors(axios)

createApp(AdminTwoFactor).mount('#two-factor-auth-settings')
createApp(EncryptionSettings).mount('#vue-admin-encryption')
