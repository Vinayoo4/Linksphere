<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">Admin Dashboard</h1>
    <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <h2 class="text-xl font-semibold mb-4">Create Newsletter</h2>
      <form @submit.prevent="submitNewsletter" class="space-y-4 max-w-lg">
        <div>
          <label class="block text-sm font-medium text-gray-700">Title</label>
          <input v-model="form.title" type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Intro</label>
          <textarea v-model="form.intro" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2"></textarea>
        </div>
        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Publish</button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { contentApi } from '../services/api';

const form = ref({
  title: '',
  intro: ''
});

const submitNewsletter = async () => {
  try {
    const payload = {
      title: form.value.title,
      content: { intro: form.value.intro },
      status: 'published',
      publishDate: new Date().toISOString(),
      tags: ['community']
    };
    await contentApi.createNewsletter(payload);
    form.value.title = '';
    form.value.intro = '';
    alert('Newsletter published!');
  } catch (error) {
    console.error('Failed to create newsletter:', error);
    alert('Failed to publish.');
  }
};
</script>
