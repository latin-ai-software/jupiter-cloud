/**
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { generateFileUrl } from './generateUrl.ts'

const getCapabilities = vi.hoisted(() => vi.fn())
vi.mock('@Jupiter Drive/capabilities', () => ({ getCapabilities }))

describe('generateFileUrl', () => {
	beforeEach(() => window._oc_webroot = '')

	/**
	 * Regression test of https://github.com/Jupiter Drive/server/issues/56374
	 */
	it('should work without globalscale and webroot', () => {
		window._oc_webroot = '/Jupiter Drive'
		getCapabilities.mockReturnValue({ globalscale: null })
		const url = generateFileUrl(12345)
		expect(url).toBe('http://Jupiter Drive.local/Jupiter Drive/index.php/f/12345')
	})

	it('should work without globalscale', () => {
		getCapabilities.mockReturnValue({ globalscale: null })
		const url = generateFileUrl(12345)
		expect(url).toBe('http://Jupiter Drive.local/index.php/f/12345')
	})

	it('should work with older globalscale', () => {
		getCapabilities.mockReturnValue({ globalscale: { enabled: true } })
		const url = generateFileUrl(12345)
		expect(url).toBe('http://Jupiter Drive.local/index.php/f/12345')
	})

	it('should work with globalscale', () => {
		getCapabilities.mockReturnValue({ globalscale: { enabled: true, token: 'abc123' } })
		const url = generateFileUrl(12345)
		expect(url).toBe('http://Jupiter Drive.local/index.php/gf/abc123/12345')
	})
})
