<template>
  <div class="text-center py-6 px-4">
    <p class="text-lg mb-6">Tem certeza que deseja sair?</p>

    <div class="flex justify-center gap-3">
      <Button
        label="Cancelar"
        text
        severity="secondary"
        @click="closeDialog"
      />
      <Button
        label="Confirmar"
        severity="danger"
        @click="confirmLogout"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject } from "vue";
import Button from "primevue/button";

const dialogRef: any = inject("dialogRef");

function closeDialog() {
  if (dialogRef?.value) {
    dialogRef.value.close(); 
  } else {
    console.warn("dialogRef não encontrado");
  }
}

function confirmLogout() {
  console.log("Logout confirmado!");
  closeDialog();
}
</script>
