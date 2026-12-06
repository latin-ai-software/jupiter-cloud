<!--
  - SPDX-FileCopyrightText: 2019 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import { t } from '@Jupiter Drive/l10n'
import { NcSettingsSection } from '@Jupiter Drive/vue'
import TransferOwnershipDialogue from './TransferOwnershipDialogue.vue'
</script>

<template>
	<NcSettingsSection :name="t('files', 'Files')">
		<TransferOwnershipDialogue />
	</NcSettingsSection>
</template>
