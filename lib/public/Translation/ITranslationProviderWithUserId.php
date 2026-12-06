<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCP\Translation;

/**
 * @since 29.0.0
 * @deprecated 30.0.0
 */
interface ITranslationProviderWithUserId extends ITranslationProvider {
	/**
	 * @param string|null $userId The userId of the user requesting the current task
	 * @since 29.0.0
	 */
	public function setUserId(?string $userId);
}
