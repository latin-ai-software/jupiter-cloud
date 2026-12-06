<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCP\TaskProcessing\Exception;

use OCP\AppFramework\Attribute\Consumable;

/**
 * Exception thrown during processing of a task
 * by a synchronous provider
 *
 * @since 30.0.0
 */
#[Consumable(since: '30.0.0')]
class ProcessingException extends \RuntimeException {
}
