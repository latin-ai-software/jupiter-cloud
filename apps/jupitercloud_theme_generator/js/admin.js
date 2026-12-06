/* SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors */
/* SPDX-License-Identifier: AGPL-3.0-only */
(() => {
	const root = document.querySelector('.jc-theme-generator')
	if (!root) return
	const preview = root.querySelector('[data-theme-preview]')
	const cssOutput = root.querySelector('[data-generated-css]')
	const names = {
		background: '--jupiter-cloud-enterprise-background',
		surface: '--jupiter-cloud-enterprise-surface',
		navigation: '--jupiter-cloud-enterprise-navigation',
		secondaryNavigation: '--jupiter-cloud-enterprise-navigation-secondary',
		text: '--jupiter-cloud-enterprise-text',
		secondaryText: '--jupiter-cloud-enterprise-muted',
		border: '--jupiter-cloud-enterprise-border',
		hover: '--jupiter-cloud-enterprise-hover',
		accent: '--jupiter-cloud-enterprise-accent',
	}
	const inputs = [...root.querySelectorAll('input[type="color"]')]
	const update = () => {
		const values = Object.fromEntries(inputs.map(input => [input.name, input.value.toLowerCase()]))
		for (const input of inputs) {
			input.nextElementSibling.textContent = values[input.name]
			preview.style.setProperty(`--preview-${input.name === 'secondaryNavigation' ? 'subnav' : input.name === 'secondaryText' ? 'muted' : input.name}`, values[input.name])
		}
		cssOutput.textContent = ':root {\n' + Object.entries(names).map(([key, token]) => `\t${token}: ${values[key]};`).join('\n') + '\n}\n'
	}
	inputs.forEach(input => input.addEventListener('input', update))
})()
