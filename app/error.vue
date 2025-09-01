<script setup lang="ts">
import type { NuxtError } from '#app'

const { error = { statusCode: 500, message: 'Erreur inconnue' } } = defineProps<{
  error?: NuxtError
}>()
</script>

<template>
  <div>
    <h1>{{ error.statusCode }}</h1>
    <p>{{ error.message }}</p>
    <NuxtLink to="/">Go back home</NuxtLink>
  </div>
</template>