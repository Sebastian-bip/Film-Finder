<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { RouterLink } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
</script>

<template>
  <header class="flex p-4">
    <RouterLink to="/">Movie Explorer</RouterLink>
    <nav class="flex gap-4">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/favorites">Favorites</RouterLink>
      <ThemeToggle />
    </nav>
  </header>
</template>
