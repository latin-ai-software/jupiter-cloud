<?php

/**
 * SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

class OC_Theme {
	public function getTitle(): string {
		return 'Jupiter Cloud';
	}

	public function getName(): string {
		return 'Jupiter Cloud';
	}

	public function getHTMLName(): string {
		return 'Jupiter Cloud';
	}

	public function getEntity(): string {
		return 'Jupiter Cloud';
	}

	public function getSlogan(): string {
		return 'Secure collaboration for modern teams';
	}

	public function getColorPrimary(): string {
		return '#0067b8';
	}

	public function getColorBackground(): string {
		return '#f3f6f9';
	}

	public function getTextColorPrimary(): string {
		return '#242424';
	}

	public function getLogo($useSvg = true): string {
		return '/themes/jupitercloud/core/img/logo.svg';
	}

	public function getShortFooter(): string {
		return '© ' . date('Y') . ' Jupiter Cloud';
	}

	public function getLongFooter(): string {
		return $this->getShortFooter() . ' · Secure collaboration for modern teams';
	}

	public function getScssVariables(): array {
		return [
			'color-primary' => '#0067b8',
			'color-primary-element' => '#0067b8',
			'color-primary-text' => '#242424',
			'color-main-background' => '#f3f6f9',
			'color-main-text' => '#242424',
			'color-background-hover' => '#e8f1f8',
		];
	}
}
