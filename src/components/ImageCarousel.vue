<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'

const props = defineProps<{
  images: { src: string; alt?: string }[]
  intervalMs?: number
}>()

const currentIndex = ref(0)
const length = computed(() => props.images.length)
let timer: number | undefined

const interval = computed(() => props.intervalMs ?? 10000)

function goTo(index: number) {
  if (!length.value) return
  const len = length.value
  currentIndex.value = (index + len) % len
}

function next() {
  goTo(currentIndex.value + 1)
}

function prev() {
  goTo(currentIndex.value - 1)
}

onMounted(() => {
  if (length.value > 1) {
    timer = window.setInterval(() => {
      next()
    }, interval.value)
  }
})

onBeforeUnmount(() => {
  if (timer !== undefined) {
    window.clearInterval(timer)
  }
})
</script>

<template>
  <div class="relative overflow-hidden rounded-lg flex items-center justify-center">
    <!-- Items -->
    <div
      v-for="(image, index) in images"
      :key="image.src + index"
      class="duration-700 ease-in-out w-full flex items-center justify-center"
      :class="index === currentIndex ? 'opacity-100' : 'opacity-0 absolute inset-0'"
    >
      <img
        :src="image.src"
        :alt="image.alt || ''"
        class="block w-auto h-auto object-contain"
      />
    </div>

    <!-- Slider indicators -->
    <div
      class="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3"
    >
      <button
        v-for="(image, index) in images"
        :key="image.src + index + '-dot'"
        type="button"
        class="w-3 h-3 rounded-full"
        :class="index === currentIndex ? 'bg-white' : 'bg-white/50'"
        :aria-label="`Slide ${index + 1}`"
        @click="goTo(index)"
      />
    </div>

    <!-- Slider controls -->
    <button
      type="button"
      class="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
      @click="prev"
    >
      <span
        class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 group-hover:bg-white shadow"
      >
        <svg
          class="w-5 h-5 text-gray-800"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="m15 19-7-7 7-7"
          />
        </svg>
        <span class="sr-only">Previous</span>
      </span>
    </button>

    <button
      type="button"
      class="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
      @click="next"
    >
      <span
        class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 group-hover:bg-white shadow"
      >
        <svg
          class="w-5 h-5 text-gray-800"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="m9 5 7 7-7 7"
          />
        </svg>
        <span class="sr-only">Next</span>
      </span>
    </button>
  </div>
</template>
