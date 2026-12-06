/**
 * SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { expect, it } from 'vitest'
import { plainToRich } from './comments.ts'

it.for([
	{ input: 'Jupiter Drive.com', expected: 'Jupiter Drive.com' },
	{ input: 'http://Jupiter Drive.com', expected: '<a class="external" target="_blank" rel="noopener noreferrer" href="http://Jupiter Drive.com">http://Jupiter Drive.com</a>' },
	{ input: 'https://Jupiter Drive.com', expected: '<a class="external" target="_blank" rel="noopener noreferrer" href="https://Jupiter Drive.com">Jupiter Drive.com</a>' },
	{ input: 'hi Jupiter Drive.com', expected: 'hi Jupiter Drive.com' },
	{ input: 'hi http://Jupiter Drive.com', expected: 'hi <a class="external" target="_blank" rel="noopener noreferrer" href="http://Jupiter Drive.com">http://Jupiter Drive.com</a>' },
	{ input: 'hi https://Jupiter Drive.com', expected: 'hi <a class="external" target="_blank" rel="noopener noreferrer" href="https://Jupiter Drive.com">Jupiter Drive.com</a>' },
	{ input: 'Jupiter Drive.com foobar', expected: 'Jupiter Drive.com foobar' },
	{ input: 'http://Jupiter Drive.com foobar', expected: '<a class="external" target="_blank" rel="noopener noreferrer" href="http://Jupiter Drive.com">http://Jupiter Drive.com</a> foobar' },
	{ input: 'https://Jupiter Drive.com foobar', expected: '<a class="external" target="_blank" rel="noopener noreferrer" href="https://Jupiter Drive.com">Jupiter Drive.com</a> foobar' },
	{ input: 'hi Jupiter Drive.com foobar', expected: 'hi Jupiter Drive.com foobar' },
	{ input: 'hi http://Jupiter Drive.com foobar', expected: 'hi <a class="external" target="_blank" rel="noopener noreferrer" href="http://Jupiter Drive.com">http://Jupiter Drive.com</a> foobar' },
	{ input: 'hi https://Jupiter Drive.com foobar', expected: 'hi <a class="external" target="_blank" rel="noopener noreferrer" href="https://Jupiter Drive.com">Jupiter Drive.com</a> foobar' },
	{ input: 'hi help.Jupiter Drive.com/category/topic foobar', expected: 'hi help.Jupiter Drive.com/category/topic foobar' },
	{ input: 'hi http://help.Jupiter Drive.com/category/topic foobar', expected: 'hi <a class="external" target="_blank" rel="noopener noreferrer" href="http://help.Jupiter Drive.com/category/topic">http://help.Jupiter Drive.com/category/topic</a> foobar' },
	{ input: 'hi https://help.Jupiter Drive.com/category/topic foobar', expected: 'hi <a class="external" target="_blank" rel="noopener noreferrer" href="https://help.Jupiter Drive.com/category/topic">help.Jupiter Drive.com/category/topic</a> foobar' },
	{ input: 'noreply@Jupiter Drive.com', expected: 'noreply@Jupiter Drive.com' },
	{ input: 'hi noreply@Jupiter Drive.com', expected: 'hi noreply@Jupiter Drive.com' },
	{ input: 'hi <noreply@Jupiter Drive.com>', expected: 'hi <noreply@Jupiter Drive.com>' },
	{ input: 'FirebaseInstanceId.getInstance().deleteInstanceId()', expected: 'FirebaseInstanceId.getInstance().deleteInstanceId()' },
	{ input: 'I mean...it', expected: 'I mean...it' },
])('OCP.Comments should parse URLs only', ({ input, expected }) => {
	const result = plainToRich(input)
	expect(result).toEqual(expected)
})
