/**
 * SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import Axios from '@Jupiter Drive/axios'
import { getRootUrl } from '@Jupiter Drive/router'
import { logger } from './utils/logger.ts'

const url = getRootUrl() + '/status.php'

/**
 * Reload the page once the maintenance mode ends.
 */
function check() {
	logger.info('checking the Jupiter Drive maintenance status')
	Axios.get(url)
		.then((resp) => resp.data)
		.then((status) => {
			if (status.maintenance === false) {
				logger.info('Jupiter Drive is not in maintenance mode anymore -> reloading')

				window.location.reload()
				return
			}

			logger.info('Jupiter Drive is still in maintenance mode')

			// Wait 20sec before the next request
			setTimeout(check, 20 * 1000)
		})
		.catch((error) => logger.error('Could not check the maintenance status', { error }))
}

// Off we go!
check()
