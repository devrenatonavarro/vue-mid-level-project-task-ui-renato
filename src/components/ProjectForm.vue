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
      <h1 class="text-white text-center font-bold text-2xl" v-if="!props.isEdit">Crear Proyecto</h1>
      <h1 class="text-white text-center font-bold text-2xl" v-else>Editar proyecto</h1>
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
        <button class="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md">Guardar</button>
      </form>
    </div>
  </div>
</template>