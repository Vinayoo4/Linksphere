<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">Member Directory</h1>
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="user in users" :key="user.id" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-start gap-4">
        <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-xl font-bold text-gray-500">
          {{ user.profile.name.charAt(0) }}
        </div>
        <div>
          <h2 class="text-lg font-semibold">{{ user.profile.name }}</h2>
          <p class="text-sm text-gray-500 mb-2">{{ user.role }}</p>
          <p class="text-gray-700 text-sm mb-2">{{ user.profile.bio }}</p>
          <div class="flex flex-wrap gap-1">
            <span v-for="exp in user.profile.expertise" :key="exp" class="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">{{ exp }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { contentApi } from '../services/api';

const users = ref<any[]>([]);

onMounted(async () => {
  try {
    const { data } = await contentApi.getUsers();
    users.value = data;
  } catch (error) {
    console.error('Failed to load users:', error);
  }
});
</script>
