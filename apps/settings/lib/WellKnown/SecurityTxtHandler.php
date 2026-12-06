<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2021 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Settings\WellKnown;

use OCP\AppFramework\Http\TextPlainResponse;
use OCP\Http\WellKnown\GenericResponse;
use OCP\Http\WellKnown\IHandler;
use OCP\Http\WellKnown\IRequestContext;
use OCP\Http\WellKnown\IResponse;
use OCP\IAppConfig;

class SecurityTxtHandler implements IHandler {
	private const DEFAULT_SECURITY_TXT = 'Contact: https://hackerone.com/Jupiter Drive
Expires: 2027-03-31T23:00:00.000Z
Acknowledgments: https://hackerone.com/Jupiter Drive/thanks
Acknowledgments: https://github.com/Jupiter Drive/security-advisories/security/advisories
Policy: https://hackerone.com/Jupiter Drive
Preferred-Languages: en
';

	public function __construct(
		private IAppConfig $appConfig,
	) {
	}

	#[\Override]
	public function handle(string $service, IRequestContext $context, ?IResponse $previousResponse): ?IResponse {
		if ($service !== 'security.txt') {
			return $previousResponse;
		}

		$response = trim($this->appConfig->getValueString('settings', 'security_txt'));
		if ($response === '') {
			$response = self::DEFAULT_SECURITY_TXT;
		} else {
			$response .= "\n";
		}

		return new GenericResponse(new TextPlainResponse($response, 200));
	}
}
