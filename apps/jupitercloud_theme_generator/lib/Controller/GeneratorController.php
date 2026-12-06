<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

namespace OCA\JupiterCloudThemeGenerator\Controller;

use OCA\JupiterCloudThemeGenerator\AppInfo\Application;
use OCA\JupiterCloudThemeGenerator\Service\Palette;
use OCA\JupiterCloudThemeGenerator\Settings\Admin;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\AuthorizedAdminSetting;
use OCP\AppFramework\Http\DataDisplayResponse;
use OCP\AppFramework\Http\RedirectResponse;
use OCP\AppFramework\Services\IAppConfig;
use OCP\IRequest;
use OCP\IURLGenerator;

class GeneratorController extends Controller {
	public function __construct(
		string $appName,
		IRequest $request,
		private IAppConfig $appConfig,
		private IURLGenerator $urlGenerator,
	) {
		parent::__construct($appName, $request);
	}

	#[AuthorizedAdminSetting(settings: Admin::class)]
	public function save(): RedirectResponse {
		$palette = Palette::sanitize($this->request->getParams());
		$this->appConfig->setAppValueString('palette', json_encode($palette, JSON_THROW_ON_ERROR));
		$this->appConfig->setAppValueString('generated_css', Palette::toCss($palette));
		$this->appConfig->setAppValueString('last_saved', gmdate(DATE_ATOM));
		$url = $this->urlGenerator->linkToRoute('settings.AdminSettings.index', ['section' => Application::APP_ID]);
		return new RedirectResponse($url . '?saved=1');
	}

	#[AuthorizedAdminSetting(settings: Admin::class)]
	public function export(): DataDisplayResponse {
		$raw = $this->appConfig->getAppValueString('palette', '');
		$stored = $raw === '' ? null : json_decode($raw, true);
		$palette = is_array($stored) ? Palette::sanitize($stored) : Palette::defaults();
		return new DataDisplayResponse(Palette::toCss($palette), 200, [
			'Content-Type' => 'text/css; charset=utf-8',
			'Content-Disposition' => 'attachment; filename="jupitercloud-enterprise.css"',
		]);
	}
}
