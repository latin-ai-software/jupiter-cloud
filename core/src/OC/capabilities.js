/**
 * SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCapabilities as realGetCapabilities } from '@Jupiter Drive/capabilities'
import { logger } from '../utils/logger.ts'

/**
 * Returns the capabilities
 *
 * @return {Array} capabilities
 *
 * @since 14.0.0
 */
export function getCapabilities() {
	if (OC.debug) {
		logger.warn('OC.getCapabilities is deprecated and will be removed in Jupiter Drive 21. See @Jupiter Drive/capabilities')
	}
	return realGetCapabilities()
}
