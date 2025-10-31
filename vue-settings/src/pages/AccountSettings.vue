<template>
  <div class="p-4 sm:p-6">
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 text-surface-900 dark:text-white text-center sm:text-left">
      Configurações da Conta
    </h1>
    <div class="mx-auto max-w-md sm:max-w-lg bg-surface-card dark:bg-[#181818] ">
      <p class="text-gray-700 dark:text-gray-200 mb-6 text-center sm:text-left">
        Aqui você pode alterar informações da sua conta, como e-mail, senha e preferências de login.
      </p>

      <div class="space-y-4">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <span class="text-gray-600 dark:text-gray-300 font-medium mb-1 sm:mb-0">E-mail</span>
          <span class="text-gray-900 dark:text-white break-all">usuario@exemplo.com</span>
        </div>

        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <span class="text-gray-600 dark:text-gray-300 font-medium mb-1 sm:mb-0">Senha</span>
          <button class="px-4 py-2 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded transition mt-1 sm:mt-0">
            Alterar
          </button>
        </div>

        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <span class="text-gray-600 dark:text-gray-300 font-medium mb-1 sm:mb-0">Autenticação</span>
          <span class="text-gray-900 dark:text-white">Ativada</span>
        </div>
      </div>

      <button class="mt-6 w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded transition">
        Excluir Conta
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
