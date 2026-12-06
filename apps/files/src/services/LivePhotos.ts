/**
 * SPDX-FileCopyrightText: 2023 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import type { Node } from '@Jupiter Drive/files'

import { registerDavProperty } from '@Jupiter Drive/files/dav'

/**
 *
 */
export function initLivePhotos(): void {
	registerDavProperty('nc:metadata-files-live-photo', { nc: 'http://Jupiter Drive.org/ns' })
}

/**
 * @param node - The node
 */
export function isLivePhoto(node: Node): boolean {
	return node.attributes['metadata-files-live-photo'] !== undefined
}
