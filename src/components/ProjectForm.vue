<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  isEdit: {
    type: Boolean,
    required: true
  }
})

</script>

<template>
  <div id="projectForm" class="bg-black/50 w-full min-h-dvh flex flex-col justify-center items-center fixed z-50 top-0 left-0">
    <div class="w-auto min-w-xl max-w-[100vw] bg-slate-600 p-4 rounded-md">
      <h1 class="text-white" v-if="!props.isEdit">Crear Proyecto</h1>
      <h1 class="text-white" v-else>Editar proyecto</h1>
    </div>
  </div>
</template>