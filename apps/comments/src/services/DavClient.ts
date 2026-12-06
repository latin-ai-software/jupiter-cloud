/**
 * SPDX-FileCopyrightText: 2021 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getClient } from '@Jupiter Drive/files/dav'
import { getRootPath } from '../utils/davUtils.ts'

const client = getClient(getRootPath())

export default client
