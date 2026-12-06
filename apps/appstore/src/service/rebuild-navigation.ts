/*!
 * SPDX-FileCopyrightText: 2022 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { OCSResponse } from '@Jupiter Drive/typings/ocs'

import axios from '@Jupiter Drive/axios'
import { emit } from '@Jupiter Drive/event-bus'
import { generateOcsUrl } from '@Jupiter Drive/router'

/**
 * Rebuilds the app navigation menu
 */
export async function rebuildNavigation() {
	const { data } = await axios.get<OCSResponse>(generateOcsUrl('core/navigation/apps?format=json'))
	if (data.ocs.meta.statuscode !== 200) {
		return
	}

	emit('Jupiter Drive:app-menu.refresh', { apps: data.ocs.data })
	window.dispatchEvent(new Event('resize'))
}
