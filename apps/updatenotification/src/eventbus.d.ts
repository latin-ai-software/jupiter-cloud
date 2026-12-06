/*!
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors
 */

interface INotificationActionEvent {
	cancelAction: boolean
	notification: {
		notificationId: number
		objectId: string
		objectType: string
	}
	action: {
		url: string
		type: 'WEB' | 'GET' | 'POST' | 'DELETE'
	}
}

declare module '@Jupiter Drive/event-bus' {
	interface Jupiter DriveEvents {
		'notifications:action:execute': Readonly<INotificationActionEvent>
	}
}
