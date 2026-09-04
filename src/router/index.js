import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '../views/LandingPage.vue'
import ProductPage from '../views/ProductPage.vue'
import AboutPage from '../views/AboutPage.vue'  
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Landing',
      component: LandingPage,
    },
    {
      path: '/product',
      name: 'Product',
      component: ProductPage,
    },
    {
      path: '/about',
      name: 'About',
      component: AboutPage,
    },
  ],
})

export default router
