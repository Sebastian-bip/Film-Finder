<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])
const query = ref('')

function submit() {
  emit('search', query.value.trim())
}
</script>

<template>
  <form class="flex gap-2" @submit.prevent="submit">
    <input v-model="query" type="search" placeholder="Search movies" aria-label="Search movies" />
    <button type="submit">Search</button>
  </form>
</template>
