<script setup>
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()
</script>

<template>
  <button type="button" @click="themeStore.toggleTheme">
    Use {{ themeStore.theme === 'light' ? 'dark' : 'light' }} mode
  </button>
</template>
