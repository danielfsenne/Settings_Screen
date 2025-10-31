<template>
  <div class="p-4 sm:p-6">
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 text-surface-900 dark:text-white text-center sm:text-left">
      Perfil
    </h1>

    <div v-if="isLoading" class="flex justify-center items-center h-40 text-gray-500 dark:text-gray-400">
      Carregando...
    </div>

    <div v-else class="mx-auto max-w-md sm:max-w-lg bg-surface-card p-6 rounded-lg">
      
      <div class="flex flex-col sm:flex-row items-center sm:items-start mb-4">
        <div class="w-24 h-24 sm:w-16 sm:h-16 bg-gray-300 dark:bg-gray-600 rounded-full flex-shrink-0"></div>
        <div class="mt-4 sm:mt-0 sm:ml-4 text-center sm:text-left">
          <h2 class="text-xl sm:text-2xl font-semibold text-surface-900 dark:text-white">{{ data?.name }}</h2>
          <p class="text-gray-600 dark:text-gray-300">{{ data?.email }}</p>
        </div>
      </div>

      <div class="mt-4 text-center sm:text-left">
        <p class="text-gray-700 dark:text-gray-200">
          Aqui você pode atualizar suas informações de perfil e visualizar os detalhes da sua conta.
        </p>
      </div>

      <button
        class="mt-6 p-2 w-full sm:w-auto sm:px-6 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition block sm:inline-block mx-auto sm:mx-0"
      >
        Editar Perfil
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserProfile } from "../composables/useUserProfile";
const { data, isLoading } = useUserProfile();
</script>

<style scoped>
</style>
