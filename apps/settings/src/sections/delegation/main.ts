/**
 * SPDX-FileCopyrightText: 2021 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import axios from '@Jupiter Drive/axios'
import { addPasswordConfirmationInterceptors } from '@Jupiter Drive/password-confirmation'
import { createApp } from 'vue'
import AdminDelegating from './AdminDelegating.vue'

addPasswordConfirmationInterceptors(axios)

createApp(AdminDelegating).mount('#admin-right-sub-granting')
