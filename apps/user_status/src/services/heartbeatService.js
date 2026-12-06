/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import HttpClient from '@Jupiter Drive/axios'
import { generateOcsUrl } from '@Jupiter Drive/router'

/**
 * Sends a heartbeat
 *
 * @param {boolean} isAway Whether or not the user is active
 * @return {Promise<void>}
 */
async function sendHeartbeat(isAway) {
	const url = generateOcsUrl('apps/user_status/api/v1/heartbeat?format=json')
	const response = await HttpClient.put(url, {
		status: isAway ? 'away' : 'online',
	})
	return response.data.ocs.data
}

export {
	sendHeartbeat,
}
