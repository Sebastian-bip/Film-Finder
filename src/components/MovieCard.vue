<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useTmdbImage } from '@/composables/useTmdbImage'

const props = defineProps({
  movie: { type: Object, required: true },
})

const { getImageUrl } = useTmdbImage()
const posterUrl = computed(() => getImageUrl(props.movie.poster_path))
const releaseYear = computed(() => props.movie.release_date || 'Unknown')
</script>

<template>
  <article class="flex flex-col gap-2">
    <RouterLink :to="{ name: 'movie-details', params: { id: movie.id } }">
      <img v-if="posterUrl" :src="posterUrl" :alt="`${movie.title} poster`" />
      <div v-else>Poster unavailable</div>
      <h2>{{ movie.title }}</h2>
    </RouterLink>
    <p>Rating: {{ movie.vote_average?.toFixed(1) ?? 'N/A' }}</p>
    <p>Release date: {{ releaseYear }}</p>
  </article>
</template>
