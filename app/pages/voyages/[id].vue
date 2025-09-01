<template>
  <section class="container mx-auto py-8">
    <UCard v-if="voyage" class="bg-gray-900/80 text-white shadow-lg">
      <template #header>
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold">{{ voyage['voyages-label'] }}</h1>
          <NuxtLink to="/voyages">
            <UButton color="primary" variant="soft" icon="i-heroicons-arrow-left" class="ml-2">Back</UButton>
          </NuxtLink>
        </div>
      </template>
      <div class="mt-4">
        <p class="mb-4 text-lg text-gray-300">{{ voyage['voyages-description'] }}</p>
        <div class="text-xl font-semibold text-primary mb-2">Price: {{ voyage['voyages-prix'] }} €</div>
        <!-- Add more details as needed -->
      </div>
    </UCard>
    <UCard v-else-if="pending" class="bg-gray-900/80 text-white shadow-lg">
      <div class="text-center text-gray-400">Loading...</div>
    </UCard>
    <UCard v-else class="bg-gray-900/80 text-white shadow-lg">
      <div class="text-center text-red-400">Voyage not found.</div>
      <div class="mt-4 text-center">
        <NuxtLink to="/voyages">
          <UButton color="primary" variant="soft" icon="i-heroicons-arrow-left">Back to list</UButton>
        </NuxtLink>
      </div>
    </UCard>
  </section>
</template>

<script setup lang="ts">

// Import Pinia store if you want to store the result
import { useVoyagesStore } from '../../stores/voyages'
import { useRoute } from 'vue-router'
import { useFetch } from 'nuxt/app'
import { watchEffect } from 'vue'

// Get the id from the route
const route = useRoute()
const id = route.params.id

// Type for a voyage item
type VoyageItem = {
  "voyages-description": string,
  "voyages-label": string,
  "voyages-pays": {
    _model: string,
    _id: string
  },
  "voyages-prix": number,
  _cby: null,
  _created: number,
  _id: string,
  _mby: null,
  _modified: number,
  _state: number
}

// Fetch the voyage data from the API using useFetch
const { data: voyage, pending } = useFetch<VoyageItem>(
  `https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/item/voyages/${id}`
)

// Optionally, store the result in Pinia for later use
const voyagesStore = useVoyagesStore()
watchEffect(() => {
  if (voyage.value && voyage.value._id) {
    if (!voyagesStore.voyages.find(v => v._id === voyage.value!._id)) {
      voyagesStore.voyages.push(voyage.value!)
    }
  }
})

// ---
// Explanatory comments:
// - useFetch is used in the page to fetch a single voyage by id.
// - The result can be stored in Pinia if you want to keep it in the global state.
// - This approach is SSR/SSG compatible and recommended for Nuxt pages.
// ---

</script>

<style scoped>
/* Custom dark theme tweaks if needed */
.u-card {
  background-color: #18181b;
}
</style>