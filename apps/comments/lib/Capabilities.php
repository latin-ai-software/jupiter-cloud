<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Comments;

use OCP\Capabilities\ICapability;

class Capabilities implements ICapability {
	/**
	 * @return array{files: array{comments: bool}}
	 */
	#[\Override]
	public function getCapabilities(): array {
		return [
			'files' => [
				'comments' => true,
			]
		];
	}
}
