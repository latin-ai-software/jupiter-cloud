/*!
 * SPDX-FileCopyrightText: 2023 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Node } from '@Jupiter Drive/files'
import type { FileStat, ResponseDataDetailed } from 'webdav'

import { getClient, getDefaultPropfind, getRootPath, resultToNode } from '@Jupiter Drive/files/dav'

export const client = getClient()

/**
 * Fetches a node from the given path
 *
 * @param path - The path to fetch the node from
 */
export async function fetchNode(path: string): Promise<Node> {
	const propfindPayload = getDefaultPropfind()
	const result = await client.stat(`${getRootPath()}${path}`, {
		details: true,
		data: propfindPayload,
	}) as ResponseDataDetailed<FileStat>
	return resultToNode(result.data)
}
