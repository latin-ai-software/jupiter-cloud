/**
 * SPDX-FileCopyrightText: 2022 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getLoggerBuilder } from '@Jupiter Drive/logger'

export default getLoggerBuilder()
	.setApp('files_version')
	.detectUser()
	.build()
