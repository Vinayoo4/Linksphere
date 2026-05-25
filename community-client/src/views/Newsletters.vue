<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">Newsletters</h1>
    <div class="grid gap-6">
      <div v-for="issue in issues" :key="issue.id" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 class="text-xl font-semibold mb-2">{{ issue.title }}</h2>
        <p class="text-sm text-gray-500 mb-4">{{ new Date(issue.publishDate).toLocaleDateString() }}</p>
        <p class="text-gray-700">{{ issue.content.intro }}</p>
        <div class="mt-4 flex gap-2">
          <span v-for="tag in issue.tags" :key="tag" class="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">{{ tag }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { contentApi } from '../services/api';

const issues = ref<any[]>([]);

onMounted(async () => {
  try {
    const { data } = await contentApi.getNewsletters();
    issues.value = data;
  } catch (error) {
    console.error('Failed to load newsletters:', error);
  }
});
</script>
