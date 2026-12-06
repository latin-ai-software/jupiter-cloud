/**
 * SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import {
	getRootUrl as realGetRootUrl,
} from '@Jupiter Drive/router'

/**
 * Creates a relative url for remote use
 *
 * @param {string} service id
 * @return {string} the url
 */
export function linkToRemoteBase(service) {
	return realGetRootUrl() + '/remote.php/' + service
}
