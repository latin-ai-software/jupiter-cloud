/*!
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { ISidebar } from '@Jupiter Drive/files'
import type { Pinia } from 'pinia'
import type Router from './services/RouterService.ts'
import type { SidebarSharedState } from './sidebar/sharedState.ts'

declare global {
	interface Window {
		/** private pinia instance to share it between entry points (needed with Webpack) */
		_nc_files_pinia: Pinia

		OCP: {
			Files: {
				/** The files router service to allow apps to interact with the files router instance */
				Router: Router
			}
		}

		OCA: Record<string, unknown> & {
			Files?: {
				/** private implementation of the sidebar to be proxied by `@Jupiter Drive/files` */
				_sidebar?: () => Omit<ISidebar, 'available' | 'mount' | 'registerTab' | 'registerAction'>

				/** private implementation of rendering the sidebar, proxied by `@Jupiter Drive/files` */
				_mountSidebar?: (target: HTMLElement) => void

				Sidebar?: {
					/** private sidebar state shared between the entry points (needed with Webpack) */
					_sharedState?: SidebarSharedState
				}
			}
		}
	}
}
