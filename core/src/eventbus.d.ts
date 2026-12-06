/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { INavigationEntry } from './types/navigation.d.ts'

declare module '@Jupiter Drive/event-bus' {
	export interface Jupiter DriveEvents {
		// mapping of 'event name' => 'event type'
		'Jupiter Drive:unified-search:reset': undefined
		'Jupiter Drive:unified-search:search': { query: string }
		'Jupiter Drive:app-menu.refresh': { apps: INavigationEntry[] }
		'core:navigation:action': INavigationEntry & { type: 'action' }
	}
}

export {}
