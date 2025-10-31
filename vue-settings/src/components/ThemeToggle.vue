<template>
  <button
    @click="toggleTheme"
    :class="[
      'p-4 rounded-full transition-all duration-300',
      isDark ? 'bg-gray-800 text-yellow-400' : 'bg-gray-200 text-gray-800'
    ]"
  >
    <i :class="isDark ? 'pi pi-moon' : 'pi pi-sun'"></i>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{ isDark: boolean }>()
const emit = defineEmits(['update:isDark'])

const toggleTheme = () => {
  emit('update:isDark', !props.isDark)
}
</script>
