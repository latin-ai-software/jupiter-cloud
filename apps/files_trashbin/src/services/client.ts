/**
 * SPDX-FileCopyrightText: 2023 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCurrentUser } from '@Jupiter Drive/auth'
import { getClient } from '@Jupiter Drive/files/dav'

export const rootPath = `/trashbin/${getCurrentUser()?.uid}/trash`

export const client = getClient()
