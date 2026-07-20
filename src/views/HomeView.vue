<script setup>
import { onMounted } from 'vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import MovieGrid from '@/components/MovieGrid.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useMovieStore } from '@/stores/movieStore'

const movieStore = useMovieStore()

onMounted(() => movieStore.fetchPopularMovies())

function handleSearch(query) {
  if (query) {
    movieStore.searchMovies(query)
  } else {
    movieStore.fetchPopularMovies()
  }
}
</script>

<template>
  <section class="flex flex-col gap-4">
    <h1>Discover movies</h1>
    <SearchBar @search="handleSearch" />
    <LoadingSpinner v-if="movieStore.loading" />
    <p v-else-if="movieStore.error">{{ movieStore.error }}</p>
    <MovieGrid v-else-if="movieStore.movies.length" :movies="movieStore.movies" />
    <p v-else>No movies found.</p>
  </section>
</template>
