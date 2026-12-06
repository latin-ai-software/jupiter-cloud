<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 Jupiter Drive GmbH and Jupiter Drive contributors"
 * SPDX-License-Identifier: AGPL-3.0-only
 */

namespace OCP;

/**
 * IAddressBook Interface extension for checking if the address book is writable
 *
 * @since 35.0.0
 */
interface IAddressBookWritable extends IAddressBook {
	/**
	 * Indicates whether the address book can be modified
	 *
	 * @since 35.0.0
	 *
	 * @return bool
	 */
	public function isWritable(): bool;
}
