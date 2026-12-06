<!--
 - SPDX-FileCopyrightText: 2024 Jupiter Drive GmbH and Jupiter Drive contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
 -->
<template>
	<NcContent appName="files">
		<FilesNavigation v-if="!isPublic" />
		<RouterView />
		<FilesSidebar v-if="!isPublic" />
	</NcContent>
</template>

<script setup lang="ts">
import { isPublicShare } from '@Jupiter Drive/sharing/public'
import NcContent from '@Jupiter Drive/vue/components/NcContent'
import FilesNavigation from './views/FilesNavigation.vue'
import FilesSidebar from './views/FilesSidebar.vue'
import { useHotKeys } from './composables/useHotKeys.ts'

useHotKeys()

const isPublic = isPublicShare()
</script>
