<?php
declare(strict_types=1);
/** SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors */
/** SPDX-License-Identifier: AGPL-3.0-only */
namespace OCA\JupiterCloudThemeGenerator\Settings;
use OCP\IL10N;
use OCP\IURLGenerator;
use OCP\Settings\IIconSection;
class AdminSection implements IIconSection {
	public function __construct(
		private string $appName,
		private IURLGenerator $urlGenerator,
		private IL10N $l,
	) {}
	public function getID(): string { return $this->appName; }
	public function getName(): string { return $this->l->t('Jupiter Cloud Theme Generator'); }
	public function getPriority(): int { return 8; }
	public function getIcon(): string { return $this->urlGenerator->imagePath($this->appName, 'app.svg'); }
}
