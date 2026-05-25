<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">Resource Library</h1>
    <div class="grid gap-6 md:grid-cols-2">
      <div v-for="resource in resources" :key="resource.id" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 class="text-xl font-semibold mb-2">{{ resource.title }}</h2>
        <p class="text-gray-700 mb-4">{{ resource.description }}</p>
        <a :href="resource.url" target="_blank" class="text-blue-600 hover:underline">Download Resource &rarr;</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { contentApi } from '../services/api';

const resources = ref<any[]>([]);

onMounted(async () => {
  try {
    const { data } = await contentApi.getResources();
    resources.value = data;
  } catch (error) {
    console.error('Failed to load resources:', error);
  }
});
</script>
