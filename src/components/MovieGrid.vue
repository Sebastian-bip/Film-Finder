<script setup>
import MovieCard from './MovieCard.vue'

defineProps({
  movies: { type: Array, required: true },
})
</script>

<template>
  <div class="grid gap-4">
    <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
  </div>
</template>
