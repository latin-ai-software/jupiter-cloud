<?php

/**
 * SPDX-FileCopyrightText: 2019-2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-FileCopyrightText: 2016 ownCloud, Inc.
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace Test\User;

class Dummy extends Backend {
	public function __construct() {
		parent::__construct(static::class);
	}
	#[\Override]
	protected function setUp(): void {
		parent::setUp();
		$this->backend = new \Test\Util\User\Dummy();
	}
}
