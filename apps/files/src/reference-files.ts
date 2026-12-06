/**
 * SPDX-FileCopyrightText: 2022 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { App } from 'vue'

import { t } from '@Jupiter Drive/l10n'
import { createApp } from 'vue'
import { NcCustomPickerRenderResult, registerCustomPickerElement, registerWidget } from '@Jupiter Drive/vue/components/NcRichText'
import FileReferencePickerElement from './views/FileReferencePickerElement.vue'
import FileWidget from './views/ReferenceFileWidget.vue'

registerWidget('file', (el, { richObjectType, richObject, accessible, interactive }) => {
	const app = createApp(FileWidget, {
		richObjectType,
		richObject,
		accessible,
		interactive,
	})
	app.mixin({ methods: { t } })
	app.mount(el)
}, () => {}, { hasInteractiveView: true, isResizable: true })

registerCustomPickerElement('files', (el, { providerId, accessible }) => {
	const app = createApp(FileReferencePickerElement, {
		providerId,
		accessible,
	})
	app.mixin({ methods: { t } })
	app.mount(el)
	return new NcCustomPickerRenderResult(el, app)
}, (el, renderResult) => {
	(renderResult.object as App).unmount()
})
