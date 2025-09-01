<template>
  <div class="min-h-screen bg-gray-950 text-gray-100">
    <UContainer class="py-4">
      <nav class="flex gap-2 justify-center">
        <NuxtLink to="/">
          <UButton color="primary" variant="soft" icon="i-heroicons-home" class="mr-2">Accueil</UButton>
        </NuxtLink>
        <NuxtLink to="/about">
          <UButton color="primary" variant="soft" icon="i-heroicons-information-circle" class="mr-2">À propos</UButton>
        </NuxtLink>
        <NuxtLink to="/voyages">
          <UButton color="primary" variant="soft" icon="i-heroicons-map" class="mr-2">Voyages</UButton>
        </NuxtLink>
      </nav>
    </UContainer>
    <main class="container mx-auto py-8">
      <slot />
    </main>
  </div>
</template>
