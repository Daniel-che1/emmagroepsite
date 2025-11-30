// src/router/index.ts
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/bevers', name: 'bevers', component: () => import('@/views/BeversView.vue') },
  { path: '/welpen', name: 'welpen', component: () => import('@/views/WelpenView.vue') },
  { path: '/scouts', name: 'scouts', component: () => import('@/views/ScoutsView.vue') },
  { path: '/explorers', name: 'explorers', component: () => import('@/views/ExplorersView.vue') },
  { path: '/fire-stam', name: 'fire-stam', component: () => import('@/views/FireStamView.vue') },
  { path: '/over-scouting', name: 'over-scouting', component: () => import('@/views/OverScoutingView.vue') },
  { path: '/lid-worden', name: 'lid-worden', component: () => import('@/views/LidWordenView.vue'), },
  { path: '/bestuur', name: 'bestuur', component: () => import('@/views/BestuurView.vue') },
  { path: '/locatie', name: 'locatie', component: () => import('@/views/LocatieView.vue') },
  { path: '/geschiedenis', name: 'geschiedenis', component: () => import('@/views/GeschiedenisView.vue') },
  {
    path: '/sociale-veiligheid-binnen-de-emmagroep',
    name: 'sociale-veiligheid',
    component: () => import('@/views/SocialeVeiligheidView.vue'),
  },
  { path: '/contact', name: 'contact', component: () => import('@/views/ContactView.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
