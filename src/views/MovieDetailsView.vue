<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { useTmdbImage } from '@/composables/useTmdbImage'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { useMovieStore } from '@/stores/movieStore'

const route = useRoute()
const movieStore = useMovieStore()
const favoriteStore = useFavoriteStore()
const { getImageUrl } = useTmdbImage()
const movie = computed(() => movieStore.selectedMovie)

function loadMovie() {
  movieStore.fetchMovieDetails(route.params.id)
}

onMounted(loadMovie)
watch(() => route.params.id, loadMovie)
</script>

<template>
  <LoadingSpinner v-if="movieStore.loading" />
  <p v-else-if="movieStore.error">{{ movieStore.error }}</p>
  <article v-else-if="movie" class="flex flex-col gap-4">
    <img v-if="movie.backdrop_path" :src="getImageUrl(movie.backdrop_path, 'w1280')" :alt="`${movie.title} backdrop`" />
    <div class="flex gap-4">
      <img v-if="movie.poster_path" :src="getImageUrl(movie.poster_path)" :alt="`${movie.title} poster`" />
      <div class="flex flex-col gap-2">
        <h1>{{ movie.title }}</h1>
        <p>Genres: {{ movie.genres.map((genre) => genre.name).join(', ') || 'N/A' }}</p>
        <p>{{ movie.overview || 'No description available.' }}</p>
        <p>Runtime: {{ movie.runtime ? `${movie.runtime} minutes` : 'N/A' }}</p>
        <p>Rating: {{ movie.vote_average?.toFixed(1) ?? 'N/A' }}</p>
        <button type="button" @click="favoriteStore.toggleFavorite(movie)">
          {{ favoriteStore.isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites' }}
        </button>
      </div>
    </div>
  </article>
</template>
