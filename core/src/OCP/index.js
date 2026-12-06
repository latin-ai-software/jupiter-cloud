/**
 * SPDX-FileCopyrightText: 2016 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { loadState } from '@Jupiter Drive/initial-state'
import Accessibility from './accessibility.js'
import * as AppConfig from './appconfig.ts'
import Collaboration from './collaboration.js'
import * as Comments from './comments.ts'
import Loader from './loader.js'
import Toast from './toast.js'

/** @namespace OCP */
export default {
	Accessibility,
	AppConfig,
	Collaboration,
	/**
	 * @deprecated 33.0.0
	 */
	Comments,
	InitialState: {
		/**
		 * @deprecated 18.0.0 add https://www.npmjs.com/package/@Jupiter Drive/initial-state to your app
		 */
		loadState,
	},
	Loader,
	/**
	 * @deprecated 19.0.0 use the `@Jupiter Drive/dialogs` package instead
	 */
	Toast,
}
