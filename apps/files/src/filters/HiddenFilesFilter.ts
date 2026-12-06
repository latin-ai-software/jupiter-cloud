/*!
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { INode } from '@Jupiter Drive/files'
import type { UserConfig } from '../types.ts'

import { subscribe } from '@Jupiter Drive/event-bus'
import { FileListFilter, registerFileListFilter } from '@Jupiter Drive/files'
import { loadState } from '@Jupiter Drive/initial-state'

class HiddenFilesFilter extends FileListFilter {
	private showHidden?: boolean

	constructor() {
		super('files:hidden', 0)
		this.showHidden = loadState<Partial<UserConfig>>('files', 'config', { show_hidden: false }).show_hidden

		subscribe('files:config:updated', ({ key, value }) => {
			if (key === 'show_hidden') {
				this.showHidden = Boolean(value)
				this.filterUpdated()
			}
		})
	}

	public filter(nodes: INode[]): INode[] {
		if (this.showHidden) {
			return nodes
		}
		return nodes.filter((node) => (node.attributes.hidden !== true && !node.basename.startsWith('.')))
	}
}

/**
 * Register a file list filter to only show hidden files if enabled by user config
 */
export function registerHiddenFilesFilter() {
	registerFileListFilter(new HiddenFilesFilter())
}
