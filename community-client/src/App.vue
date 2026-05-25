<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="bg-white shadow-sm">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="font-bold text-xl text-blue-600">SALTEDHASH</span>
        </div>
        <div class="flex gap-4">
          <router-link to="/" class="hover:text-blue-600">Home</router-link>
          <router-link to="/newsletters" class="hover:text-blue-600">Newsletters</router-link>
          <router-link to="/resources" class="hover:text-blue-600">Resources</router-link>
          <router-link to="/directory" class="hover:text-blue-600">Directory</router-link>
          <router-link to="/admin" class="hover:text-blue-600 font-semibold text-gray-600">Admin</router-link>
        </div>
      </nav>
    </header>
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
// Main layout component
</script>
