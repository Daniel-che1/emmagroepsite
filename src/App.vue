<!-- src/App.vue -->
<script setup lang="ts">
import { RouterView, RouterLink, useRoute } from 'vue-router'
import { ref } from 'vue'

type NavLink = { to: string; label: string }

const route = useRoute()

const ishovering = ref(false)
let hideTimeout: ReturnType<typeof setTimeout> | null = null

const navLinks: NavLink[] = [
  { to: '/', label: 'Home' },
  { to: '/bevers', label: 'Bevers' },
  { to: '/welpen', label: 'Welpen' },
  { to: '/scouts', label: 'Scouts' },
  { to: '/explorers', label: 'Explorers' },
  { to: '/fire-stam', label: 'FIRE stam' },
]

const overScoutingLinks: NavLink[] = [
  { to: '/lid-worden', label: 'Lid worden' },
  { to: '/bestuur', label: 'Bestuur' },
  { to: '/locatie', label: 'Locatie' },
  { to: '/geschiedenis', label: 'Geschiedenis' },
  {
    to: '/sociale-veiligheid-binnen-de-emmagroep',
    label: 'Sociale Veiligheid',
  },
  { to: '/contact', label: 'Contact' },
]

function handleMouseEnter() {
  if (hideTimeout) {
    clearTimeout(hideTimeout)
    hideTimeout = null
  }
  ishovering.value = true
}

function handleMouseLeave() {
  hideTimeout = setTimeout(() => {
    ishovering.value = false
  }, 100)
}

function isActive(path: string) {
  return route.path === path
}

function isOverScoutingActive() {
  if (route.path === '/over-scouting') return true
  return overScoutingLinks.some((link) => link.to === route.path)
}
</script>

<template>
  <div class="min-h-screen bg-[#f5f2e9]">
    <header class="border-b border-[#e0dccf] bg-[#f5f2e9]">
      <div class="max-w-6xl mx-auto px-6 pt-4 pb-4">
        <nav class="flex justify-end gap-6 text-lg font-medium text-gray-800">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="transition hover:text-black"
            :class="{
              'font-bold text-black border-b-2 border-[#1faf0c] pb-1':
                isActive(link.to),
            }"
          >
            {{ link.label }}
          </RouterLink>

          <div
            @mouseenter="handleMouseEnter"
            @mouseleave="handleMouseLeave"
            class="relative"
          >
            <RouterLink
              to="/over-scouting"
              class="flex items-center gap-1 transition hover:text-black"
              :class="{
                'font-bold text-black border-b-2 border-[#1faf0c] pb-1':
                  isOverScoutingActive(),
              }"
            >
              <span>Over Scouting</span>
              <span class="text-xs">▾</span>
            </RouterLink>

            <div
              class="absolute right-0 top-full mt-1 bg-white text-gray-800 shadow-lg rounded-md min-w-[220px] transition"
              :class="{
                'opacity-100 pointer-events-auto': ishovering,
                'opacity-0 pointer-events-none': !ishovering,
              }"
            >
              <RouterLink
                v-for="item in overScoutingLinks"
                :key="item.to"
                :to="item.to"
                class="block px-4 py-3 hover:bg-[#f0f7f2] rounded-md text-sm"
                :class="{
                  'font-semibold text-[#1faf0c]': isActive(item.to),
                }"
              >
                {{ item.label }}
              </RouterLink>
            </div>
          </div>
        </nav>

        <RouterLink to="/">
          <img
            src="/emmagroep-banner.png"
            alt="Emmagroep banner"
            class="w-full h-auto mt-4 rounded-lg shadow-md cursor-pointer"
          />
        </RouterLink>
      </div>
    </header>

    <main class="px-4 md:px-6 py-8 md:py-12">
      <div
        class="max-w-5xl mx-auto bg-white rounded-2xl shadow-md md:shadow-lg p-6 md:p-10"
      >
        <RouterView />
      </div>
    </main>
  </div>
</template>
