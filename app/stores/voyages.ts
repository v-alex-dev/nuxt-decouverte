// Pinia store for managing voyages data
// This store handles fetching, storing, and exposing voyages from the API
// It uses state, getters, and actions as recommended by Pinia best practices
import { defineStore } from 'pinia'
import { useFetch } from '#app'
// Type definition for a voyage item (from your API)
export type VoyageItem = {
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

export const useVoyagesStore = defineStore('voyages', {
  state: () => ({
    voyages: [] as VoyageItem[],
    loading: false as boolean,
    error: null as string | null
  }),
  getters: {
    // Returns all voyages
    allVoyages: (state) => state.voyages,
    // Returns voyages sorted by label
    sortedVoyages: (state) => [...state.voyages].sort((a, b) => a["voyages-label"].localeCompare(b["voyages-label"]))
  },
  actions: {
    // Fetches voyages from the API using $fetch for SSR/SSG compatibility in Nuxt 4
    // Do NOT use useFetch in a Pinia store, as it requires Nuxt context
    async fetchVoyages() {
      this.loading = true
      this.error = null
      const {data } = await useFetch<VoyageItem[]>('https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/items/voyages', {
      })
      this.voyages = data.value || []
      if (this.voyages.length === 0) {
        this.error = 'No voyages found.'
      }
      this.loading = false
  }
}
})
