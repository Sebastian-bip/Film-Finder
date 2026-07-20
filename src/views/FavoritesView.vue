<script setup>
import MovieGrid from '@/components/MovieGrid.vue'
import { useFavoriteStore } from '@/stores/favoriteStore'

const favoriteStore = useFavoriteStore()
</script>

<template>
  <section class="flex flex-col gap-4">
    <h1>Favorites</h1>
    <MovieGrid v-if="favoriteStore.favorites.length" :movies="favoriteStore.favorites" />
    <p v-else>Your favorite movies will appear here.</p>
  </section>
</template>
