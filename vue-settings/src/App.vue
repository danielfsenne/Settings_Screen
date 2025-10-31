<template>
  <div class="min-h-screen bg-white dark:bg-[#181818] text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <div class="flex justify-end p-4">
      <ThemeToggle />
    </div>

    <RouterView />
  </div>

  <DynamicDialog />
</template>

<script setup lang="ts">
</script>
