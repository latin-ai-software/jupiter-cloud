/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { generateRemoteUrl } from '@Jupiter Drive/router'

/**
 *
 */
function getRootPath() {
	return generateRemoteUrl('dav/comments')
}

export { getRootPath }
