
import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../views/HomePage.vue'
import AboutPage from '../views/AboutPage.vue'
import ContactPage from '../views/ContactPage.vue'
import TodoPage from '@/views/TodoPage.vue'

const routes = [
  { path: '/home', name: 'Home', component: HomePage },
  { path: '/about', name: 'About', component: AboutPage },
  { path: '/contact', name: 'Contact', component: ContactPage },
  { path: '/todo', name: 'Todo', component: TodoPage}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
