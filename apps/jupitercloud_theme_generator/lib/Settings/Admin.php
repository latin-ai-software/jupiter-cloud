<?php
declare(strict_types=1);
/** SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors */
/** SPDX-License-Identifier: AGPL-3.0-only */
namespace OCA\JupiterCloudThemeGenerator\Settings;
use OCA\JupiterCloudThemeGenerator\AppInfo\Application;
use OCA\JupiterCloudThemeGenerator\Service\Palette;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\AppFramework\Services\IAppConfig;
use OCP\IURLGenerator;
use OCP\Settings\IDelegatedSettings;
use OCP\Util;
class Admin implements IDelegatedSettings {
	public function __construct(private IAppConfig $appConfig, private IURLGenerator $urlGenerator) {}
	public function getForm(): TemplateResponse {
		$raw = $this->appConfig->getAppValueString('palette', '');
		$stored = $raw === '' ? null : json_decode($raw, true);
		$palette = is_array($stored) ? Palette::sanitize($stored) : Palette::defaults();
		Util::addStyle(Application::APP_ID, 'admin');
		Util::addScript(Application::APP_ID, 'admin');
		return new TemplateResponse(Application::APP_ID, 'admin', [
			'palette' => $palette,
			'css' => Palette::toCss($palette),
			'saveUrl' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.generator.save'),
			'exportUrl' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.generator.export'),
			'saved' => isset($_GET['saved']),
		], '');
	}
	public function getSection(): string { return Application::APP_ID; }
	public function getPriority(): int { return 8; }
	public function getName(): ?string { return null; }
	public function getAuthorizedAppConfig(): array {
		return [Application::APP_ID => ['/^(palette|generated_css|last_saved)$/']];
	}
}
