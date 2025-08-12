import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/project-list',
    component: () => import('../views/ProjectList.vue')
  },
  {
    path: '/task-list/:id',
    component: () => import('../views/TaskList.vue')
  },
  {
    path: '/:pathMatch(.*)*',
     redirect: '/project-list'
  }
];

const router = createRouter({ history: createWebHistory(), routes });

export default router;