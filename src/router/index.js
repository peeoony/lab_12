import { createRouter, createWebHistory } from 'vue-router'
import Trees from '../views/Trees.vue'
import Joke from '../views/Joke.vue'
import Feedback from '../views/Feedback.vue'

const routes = [
  { path: '/', component: Trees },
  { path: '/joke', component: Joke },
  { path: '/feedback', component: Feedback }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router