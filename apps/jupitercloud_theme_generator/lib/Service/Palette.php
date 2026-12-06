<?php
declare(strict_types=1);
/** SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors */
/** SPDX-License-Identifier: AGPL-3.0-only */
namespace OCA\JupiterCloudThemeGenerator\Service;

class Palette {
	public static function defaults(): array {
		return [
			'background' => '#f5f6f8', 'surface' => '#ffffff',
			'navigation' => '#202936', 'secondaryNavigation' => '#303b4a',
			'text' => '#202936', 'secondaryText' => '#64748b',
			'border' => '#e2e8f0', 'hover' => '#fff4df', 'accent' => '#f59e0b',
		];
	}

	public static function sanitize(array $input): array {
		$result = self::defaults();
		foreach ($result as $key => $default) {
			$value = $input[$key] ?? $default;
			if (is_string($value) && preg_match('/^#[0-9a-fA-F]{6}$/D', $value) === 1) {
				$result[$key] = strtolower($value);
			}
		}
		return $result;
	}

	public static function toCss(array $input): string {
		$p = self::sanitize($input);
		$tokens = [
			'--jupiter-cloud-enterprise-background' => $p['background'],
			'--jupiter-cloud-enterprise-surface' => $p['surface'],
			'--jupiter-cloud-enterprise-navigation' => $p['navigation'],
			'--jupiter-cloud-enterprise-navigation-secondary' => $p['secondaryNavigation'],
			'--jupiter-cloud-enterprise-text' => $p['text'],
			'--jupiter-cloud-enterprise-muted' => $p['secondaryText'],
			'--jupiter-cloud-enterprise-border' => $p['border'],
			'--jupiter-cloud-enterprise-hover' => $p['hover'],
			'--jupiter-cloud-enterprise-accent' => $p['accent'],
		];
		$lines = array_map(static fn (string $key, string $value): string => "\t$key: $value;", array_keys($tokens), array_values($tokens));
		return ":root {\n" . implode("\n", $lines) . "\n}\n";
	}
}
