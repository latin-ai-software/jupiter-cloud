/**
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getCapabilities } from '@Jupiter Drive/capabilities'
import { generateUrl, getBaseUrl } from '@Jupiter Drive/router'

interface IGlobalScaleCapabilities {
	token?: string
}

/**
 * @param fileid - The file ID to generate the direct file link for
 */
export function generateFileUrl(fileid: number): string {
	const baseURL = getBaseUrl()

	const { globalscale } = getCapabilities() as { globalscale?: IGlobalScaleCapabilities }
	if (globalscale?.token) {
		return generateUrl('/gf/{token}/{fileid}', {
			token: globalscale.token,
			fileid,
		}, { baseURL })
	}

	return generateUrl('/f/{fileid}', {
		fileid,
	}, {
		baseURL,
	})
}
