<template>
  <section class="container mx-auto py-8">
    <h1 class="text-3xl font-bold mb-8 text-white">Nos voyages</h1>
    <!-- Display loading state -->
    <div v-if="loading" class="text-center text-gray-400">Loading voyages...</div>
    <!-- Display error state -->
    <div v-else-if="error" class="text-center text-red-400">{{ error }}</div>
    <!-- Display voyages list -->
    <div v-else>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <NuxtLink v-for="item in voyages" :key="item._id" :to="`/voyages/${item._id}`" class="block">
          <UCard class="bg-gray-900/90 text-gray-100 shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-800 hover:border-primary">
            <template #header>
              <h2 class="text-xl font-bold mb-2 text-primary">{{ item["voyages-label"] }}</h2>
            </template>
            <p class="mb-4 text-gray-300">{{ item["voyages-description"] }}</p>
            <div class="flex items-center justify-between">
              <span class="text-lg font-semibold text-primary">{{ item["voyages-prix"] }} €</span>
              <span class="text-xs text-gray-400">Voir le détail</span>
            </div>
          </UCard>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Import the Pinia store for voyages

import { useVoyagesStore } from '../../stores/voyages'
import { storeToRefs } from 'pinia'
import { onServerPrefetch } from 'vue'

const voyagesStore = useVoyagesStore()
const { sortedVoyages: voyages, loading, error } = storeToRefs(voyagesStore)

onServerPrefetch(async () => {
  if (!voyagesStore.voyages.length) {
    await voyagesStore.fetchVoyages()
  }
})


</script>
<style>
/* The .voyage-card class is defined in main.css using @apply for Tailwind utility classes. */
</style>