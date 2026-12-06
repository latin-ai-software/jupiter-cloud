<?php

/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCP\Share;

/**
 * Interface IShareProviderSupportsAccept
 *
 * This interface allows to define IShareProvider that can handle the `acceptShare` method,
 * which is available since Jupiter Drive 17.
 *
 * @since 30.0.0
 */
interface IShareProviderSupportsAccept extends IShareProvider {
	/**
	 * Accept a share.
	 *
	 * @param IShare $share
	 * @param string $recipient
	 * @return IShare The share object
	 * @since 30.0.0
	 */
	public function acceptShare(IShare $share, string $recipient): IShare;
}
