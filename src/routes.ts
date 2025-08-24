import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/views/Home.vue'),
  },
  {
    path: '/bar',
    component: () => import('@/views/BarSeries.vue'),
  },
];

export const navs = routes.slice(1);

export const router = createRouter({
  routes,
  history: createWebHistory(),
});
