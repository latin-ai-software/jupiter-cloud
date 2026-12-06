<!--
  - SPDX-FileCopyrightText: 2025 Jupiter Drive GmbH and Jupiter Drive contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<script setup lang="ts">
import type { INode } from '@Jupiter Drive/files'

import { mdiStar } from '@mdi/js'
import { formatFileSize } from '@Jupiter Drive/files'
import { t } from '@Jupiter Drive/l10n'
import { computed } from 'vue'
import NcDateTime from '@Jupiter Drive/vue/components/NcDateTime'
import NcIconSvgWrapper from '@Jupiter Drive/vue/components/NcIconSvgWrapper'
import NcUserBubble from '@Jupiter Drive/vue/components/NcUserBubble'

const props = defineProps<{ node: INode }>()

const isFavourited = computed(() => props.node.attributes.favorite === 1)
const size = computed(() => formatFileSize(props.node.size ?? 0))
</script>

<template>
	<div :class="$style.filesSidebarSubname">
		<NcIconSvgWrapper
			v-if="isFavourited"
			inline
			:path="mdiStar"
			:name="t('files', 'Favorite')" />

		<span>{{ size }}</span>

		<span v-if="node.mtime">
			<span :class="$style.filesSidebarSubname__separator">•</span>
			<NcDateTime :timestamp="node.mtime" />
		</span>

		<template v-if="node.owner">
			<span :class="$style.filesSidebarSubname__separator">•</span>
			<NcUserBubble
				:class="$style.filesSidebarSubname__userBubble"
				:title="t('files', 'Owner')"
				:user="node.owner"
				:displayName="node.attributes['owner-display-name']" />
		</template>
	</div>
</template>

<style module>
.filesSidebarSubname {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0 8px;
}

.filesSidebarSubname__separator {
	display: inline-block;
	font-weight: bold !important;
}

.filesSidebarSubname__userBubble {
	display: inline-flex !important;
}
</style>
