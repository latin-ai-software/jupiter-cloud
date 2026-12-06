/**
 * SPDX-FileCopyrightText: 2021 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getBuilder } from '@Jupiter Drive/browser-storage'

export default getBuilder('core')
	.clearOnLogout()
	.persist()
	.build()
