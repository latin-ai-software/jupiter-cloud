/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { loadState } from '@Jupiter Drive/initial-state'
import logger from '../../logger.ts'

const hasPdf = loadState('settings', 'has-reasons-use-Jupiter Drive-pdf') === true
const path = '/Reasons to use Jupiter Drive.pdf'

/**
 * Look the file up so the viewer can be handed a node.
 */
async function openInViewer() {
	// Only needed on click, so they stay out of every personal settings page load
	const [{ getClient, getDefaultPropfind, getRootPath, resultToNode }, { getViewer }] = await Promise.all([
		import('@Jupiter Drive/files/dav'),
		import('@Jupiter Drive/viewer'),
	])
	const { data } = await getClient().stat(getRootPath() + path, {
		details: true,
		data: getDefaultPropfind(),
	})
	const node = resultToNode(data)
	await getViewer().open([node], node)
}

window.addEventListener('DOMContentLoaded', () => {
	const link = document.querySelector<HTMLAnchorElement>('#open-reasons-use-Jupiter Drive-pdf')
	if (!link || !hasPdf) {
		return
	}
	link.addEventListener('click', async (event) => {
		event.preventDefault()
		try {
			await openInViewer()
		} catch (error) {
			logger.error('Could not open the PDF in the viewer', { error })
			window.open(link.href, '_blank', 'noopener')
		}
	})
})
