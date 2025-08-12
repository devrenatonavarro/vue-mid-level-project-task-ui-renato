<template>
  <ProjectForm v-if="showForm" :is-edit="isEdit" @close="showForm = false" />
  <div class="custom-container !mb-12">
    <h1 class="text-white px-4 sm:px-0 text-2xl font-light">
      Lista de proyectos
    </h1>
    <div class="my-4 flex flex-col gap-2">
      <div class="flex flex-col gap-3 md:flex-row">
        <input
          class="w-full text-white py-2 px-4 bg-gray-800 rounded-lg"
          placeholder="Filtra por nombre"
          type="search"
          @input="filterForName($event)"
        />
        <button
          class="text-white bg-blue-500 py-2 px-4 rounded-lg whitespace-nowrap"
          @click="createNewProject"
        >
          Nuevo proyecto
        </button>
      </div>
      <div>
        <label class="text-white">
          <input
            type="checkbox"
            class="mr-2"
            @change="filterToggleActive($event)"
          />
          Mostrar solo activos
        </label>
      </div>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr>
            <th class="text-left text-white">#</th>
            <th class="text-left text-white">Nombre</th>
            <th class="text-left text-white">Descripción</th>
            <th class="text-left text-white">Estado</th>
            <th class="text-left text-white">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(project, index) in filteredProjects" :key="project.id">
            <td class="text-white">{{ index + 1 }}</td>
            <td class="text-white">{{ project.name }}</td>
            <td class="text-white">{{ project.description }}</td>
            <td class="text-white">
              <span
                v-bind:class="{
                  'text-red-500': project.status === 'inactive',
                  'text-green-500': project.status === 'active',
                }"
                >{{ project.status }}</span
              >
            </td>
            <td class="text-white">
              <div class="flex items-center gap-2">
                <button class="text-blue-500">Editar</button>
                <button class="text-blue-500">
                  <RouterLink :to="`/task-list/${project.id}`">Ver</RouterLink>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import ProjectForm from "../components/ProjectForm.vue";

const url = ref("https://681507e7225ff1af162aeb7e.mockapi.io/api/v1/projects");
const showForm = ref(false);
const isEdit = ref(false);

const projects = ref<
  { id: string; description: string; name: string; status: string }[]
>([]);
const filteredProjects = ref<
  { id: string; description: string; name: string; status: string }[]
>([]);

const filterForName = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const name = input.value.toLowerCase().split(" ").join("");
  filteredProjects.value = projects.value.filter((project) => {
    const searchTerm = project.name.toLowerCase().split(" ").join("");
    return searchTerm.includes(name);
  });
};

const filterToggleActive = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const isChecked = input.checked;
  filteredProjects.value = projects.value.filter((project) => {
    return isChecked ? project.status === "active" : true;
  });
};

const createNewProject = () => {
  showForm.value = true;
  isEdit.value = false;
};

onMounted(() => {
  axios.get(url.value).then((response) => {
    projects.value = response.data;
    filteredProjects.value = response.data;
  });
});
</script>
