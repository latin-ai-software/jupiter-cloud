/*!
 * SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getLoggerBuilder } from '@Jupiter Drive/logger'

export const logger = getLoggerBuilder()
	.detectLogLevel()
	.setApp('workflowengine')
	.build()
