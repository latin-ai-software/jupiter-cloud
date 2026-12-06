/**
 * SPDX-FileCopyrightText: 2023 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { registerFileAction } from '@Jupiter Drive/files'
import { action } from './actions/inlineUnreadCommentsAction.ts'

registerFileAction(action)
