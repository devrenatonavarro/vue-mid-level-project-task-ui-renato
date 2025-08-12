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
      <div class="w-full relative">
        <h1 class="text-white text-center font-bold text-2xl" v-if="!props.isEdit">Crear Proyecto</h1>
        <h1 class="text-white text-center font-bold text-2xl" v-else>Editar proyecto</h1>
        <button
          class="absolute top-1.5 right-2 text-white rounded-sm cursor-pointer hover:bg-white hover:text-slate-600"
          @click="$emit('close')"
        >
          <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="24px" width="24px" xmlns="http://www.w3.org/2000/svg"><path d="M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"></path></svg>
        </button>
      </div>
      <form class="mt-4 flex flex-col gap-4">
        <div class="flex flex-col gap-4">
          <label for="name" class="text-white">Nombre del proyecto</label>
          <input id="name" type="text" placeholder="Nombre del proyecto" class="p-2 rounded-md bg-white" />
        </div>
        <div class="flex flex-col gap-4">
          <label for="description" class="text-white">Descripción del proyecto</label>
          <textarea id="description" placeholder="Descripción del proyecto" class="p-2 rounded-md bg-white"></textarea>
        </div>
        <div class="flex flex-col gap-4">
          <label for="status" class="text-white">Estado del proyecto</label>
          <select id="status" class="p-2 rounded-md bg-white">
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </select>
        </div>
        <button class="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md">
          {{ props.isEdit ? "Actualizar" : "Crear Proyecto" }}
        </button>
      </form>
    </div>
  </div>
</template>