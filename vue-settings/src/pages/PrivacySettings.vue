<template>
  <div class="max-w-md mx-auto p-6 rounded-md bg-white dark:bg-[#181818] text-gray-900 dark:text-white">
    <h3 class="text-xl font-semibold mb-6">Privacidade</h3>
    <ul class="space-y-4">
      <li class="flex justify-between items-center">
        <div class="flex items-center gap-4">
          <i class="pi pi-lock text-lg"></i>
          <span>Perfil privado</span>
        </div>
        <input type="checkbox" v-model="privateProfile" class="toggle-checkbox" />
      </li>

      <li class="flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-3 py-2">
        <div class="flex items-center gap-4">
          <i class="pi pi-users text-lg"></i>
          <span>Marcações e menções</span>
        </div>
        <i class="pi pi-chevron-right"></i>
      </li>

      <li class="flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-3 py-2">
        <div class="flex items-center gap-4">
          <i class="pi pi-eye text-lg"></i>
          <span>Status online</span>
        </div>
        <span class="text-gray-500 dark:text-gray-400 text-sm">Ninguém</span>
        <i class="pi pi-chevron-right"></i>
      </li>

      <li class="flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-3 py-2">
        <div class="flex items-center gap-4">
          <i class="pi pi-user-minus text-lg"></i>
          <span>Perfis restritos</span>
        </div>
        <i class="pi pi-chevron-right"></i>
      </li>

      <li class="flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-3 py-2">
        <div class="flex items-center gap-4">
          <i class="pi pi-ban text-lg"></i>
          <span>Perfis bloqueados</span>
        </div>
        <i class="pi pi-chevron-right"></i>
      </li>

      <li class="flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-3 py-2">
        <div class="flex items-center gap-4">
          <i class="pi pi-eye-slash text-lg"></i>
          <span>Palavras ocultas</span>
        </div>
        <i class="pi pi-chevron-right"></i>
      </li>
    </ul>

    <hr class="my-6 border-gray-300 dark:border-gray-700" />

    <div class="text-gray-500 dark:text-gray-400 text-sm mb-4">
      Outras configurações de privacidade<br />
      <small>
        Algumas configurações, como as de restrição, se aplicam ao Threads e ao Instagram, e podem ser gerenciadas no Instagram.
      </small>
    </div>

    <button class="flex items-center gap-3 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
      <i class="pi pi-eye-slash"></i>
      Ocultar número de curtidas e compartilhamentos
      <i class="pi pi-external-link ml-auto"></i>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const privateProfile = ref(false);
</script>

<style scoped>
.toggle-checkbox {
  width: 40px;
  height: 20px;
  -webkit-appearance: none;
  background: #444;
  outline: none;
  border-radius: 20px;
  box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  transition: background 0.3s;
  cursor: pointer;
  position: relative;
}
.toggle-checkbox:checked {
  background: #646cff;
}
.toggle-checkbox::before {
  content: "";
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 16px;
  top: 2px;
  left: 2px;
  background: white;
  transition: 0.3s;
}
.toggle-checkbox:checked::before {
  left: 22px;
}
</style>
