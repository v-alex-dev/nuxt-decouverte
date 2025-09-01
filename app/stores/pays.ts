// Pinia store for countries
// This store handles fetching countries from the API and managing state
import { defineStore } from 'pinia'

// Define a type for a country (adjust fields as needed)
interface Country {
  _id: string;
  label?: string;
  name?: string;
  // ...add other fields as needed
}

export const usePaysStore = defineStore('pays', {
  state: () => ({
    countries: [] as Country[], // List of countries fetched from the API
    loading: false, // Loading state
    error: null as string | null // Error state
  }),
  getters: {
    // Returns the number of countries
    countriesCount: (state) => state.countries.length
  },
  actions: {
    /**
     * Fetches countries from the API and updates the state
     * This action is called on the server for SSG compatibility
     */
    async fetchCountries() {
      this.loading = true
      this.error = null
      try {
        // Replace with your actual API endpoint
        const response = await $fetch<Country[]>('/api/pays')
        this.countries = response
      } catch (err: any) {
        this.error = err?.message || String(err)
      } finally {
        this.loading = false
      }
    }
  }
})
