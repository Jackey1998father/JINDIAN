import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  { path: '/', component: () => import('@/views/Home.vue') },
  { path: '/services', component: () => import('@/views/Services.vue') },
  { path: '/menu', redirect: '/services' },
  { path: '/management', component: () => import('@/views/Management.vue') },
  { path: '/contact', component: () => import('@/views/Contact.vue') },
  { path: '/join-us', component: () => import('@/views/JoinUs.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFound.vue') }
]
export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      const header = document.querySelector('.nav-shell')
      return { el: to.hash, top: header ? header.getBoundingClientRect().bottom + 20 : 120 }
    }
    return { top: 0 }
  }
})
