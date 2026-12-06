/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import HttpClient from '@Jupiter Drive/axios'
import { generateOcsUrl } from '@Jupiter Drive/router'

/**
 * Fetches all predefined statuses from the server
 *
 * @return {Promise<object[]>}
 */
async function fetchAllPredefinedStatuses() {
	const url = generateOcsUrl('apps/user_status/api/v1/predefined_statuses?format=json')
	const response = await HttpClient.get(url)

	return response.data.ocs.data
}

export {
	fetchAllPredefinedStatuses,
}
