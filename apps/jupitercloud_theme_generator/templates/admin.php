<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 Jupiter Cloud contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

/** @var array $_ */
/** @var \OCP\IL10N $l */
?>
<div class="section jc-theme-generator">
	<h2><?php p($l->t('Jupiter Cloud Theme Generator')); ?></h2>
	<p><?php p($l->t('Set your workspace colors, preview the result, and save the palette or export CSS.')); ?></p>
	<?php if ($_['saved']): ?><div class="message success" role="status"><?php p($l->t('Palette saved.')); ?></div><?php endif; ?>
	<form method="post" action="<?php p($_['saveUrl']); ?>">
		<input type="hidden" name="requesttoken" value="<?php p($_['requesttoken']); ?>">
		<div class="jc-theme-generator__fields">
			<?php foreach (['background'=>'Background','surface'=>'Surface','navigation'=>'Navigation','secondaryNavigation'=>'Secondary navigation','text'=>'Text','secondaryText'=>'Secondary text','border'=>'Border','hover'=>'Hover','accent'=>'Accent'] as $key => $label): ?>
			<label class="jc-theme-generator__field">
				<span><?php p($l->t($label)); ?></span>
				<input type="color" name="<?php p($key); ?>" value="<?php p($_['palette'][$key]); ?>" aria-label="<?php p($l->t($label)); ?>">
				<code><?php p($_['palette'][$key]); ?></code>
			</label>
			<?php endforeach; ?>
		</div>
		<div class="jc-theme-generator__preview" data-theme-preview style="--preview-bg:<?php p($_['palette']['background']); ?>;--preview-surface:<?php p($_['palette']['surface']); ?>;--preview-nav:<?php p($_['palette']['navigation']); ?>;--preview-subnav:<?php p($_['palette']['secondaryNavigation']); ?>;--preview-text:<?php p($_['palette']['text']); ?>;--preview-muted:<?php p($_['palette']['secondaryText']); ?>;--preview-border:<?php p($_['palette']['border']); ?>;--preview-hover:<?php p($_['palette']['hover']); ?>;--preview-accent:<?php p($_['palette']['accent']); ?>">
			<div class="jc-theme-generator__preview-nav"><strong>Jupiter Cloud</strong><span><?php p($l->t('Enterprise workspace')); ?></span><b><?php p($l->t('Files')); ?></b></div>
			<div class="jc-theme-generator__preview-body"><h3><?php p($l->t('Project files')); ?></h3><div class="jc-theme-generator__preview-card"><span class="jc-theme-generator__folder" aria-hidden="true">▰</span><strong><?php p($l->t('Shared documents')); ?></strong><small><?php p($l->t('12 items · Updated today')); ?></small><button type="button"><?php p($l->t('Upload')); ?></button></div></div>
		</div>
		<div class="jc-theme-generator__actions">
			<button class="primary" type="submit"><?php p($l->t('Save palette')); ?></button>
			<a class="button" href="<?php p($_['exportUrl']); ?>"><?php p($l->t('Export saved CSS')); ?></a>
		</div>
	</form>
	<p><?php p($l->t('Saving stores the palette and CSS in this app. Export downloads CSS; generated tokens are not automatically applied across Nextcloud components.')); ?></p>
	<h3><?php p($l->t('Generated CSS')); ?></h3>
	<pre class="jc-theme-generator__output"><code data-generated-css><?php p($_['css']); ?></code></pre>
</div>
