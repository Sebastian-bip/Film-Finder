<script setup>
import { onMounted } from 'vue'
import Footer from '@/components/Footer.vue'
import Navbar from '@/components/Navbar.vue'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

onMounted(() => themeStore.applyTheme())
</script>

<template>
  <div class="flex flex-col">
    <Navbar />
    <main class="flex-1 p-4">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>
