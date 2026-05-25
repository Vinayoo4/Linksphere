import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/newsletters',
    name: 'Newsletters',
    component: () => import('../views/Newsletters.vue'),
  },
  {
    path: '/resources',
    name: 'Resources',
    component: () => import('../views/Resources.vue'),
  },
  {
    path: '/directory',
    name: 'MemberDirectory',
    component: () => import('../views/MemberDirectory.vue'),
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/Admin.vue'),
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
