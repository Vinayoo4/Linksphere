<template>
  <div>
    <h1 class="text-4xl font-bold mb-4">Welcome to SALTEDHASH</h1>
    <p class="text-lg text-gray-600 mb-8">
      A curated community, newsletter, and knowledge network for founders and creators.
    </p>
    <div class="grid md:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 class="text-xl font-semibold mb-2">Curated Newsletters</h2>
        <p class="text-gray-600">Access high-signal insights without the noise.</p>
        <router-link to="/newsletters" class="text-blue-600 mt-4 inline-block">Read Latest Issues &rarr;</router-link>
      </div>
      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 class="text-xl font-semibold mb-2">Resource Library</h2>
        <p class="text-gray-600">Templates, guides, and tools to accelerate your growth.</p>
        <router-link to="/resources" class="text-blue-600 mt-4 inline-block">Browse Resources &rarr;</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
