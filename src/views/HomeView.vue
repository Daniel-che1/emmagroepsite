<script setup lang="ts">
import ImageCarousel from '@/components/ImageCarousel.vue'

const images = [
  { src: '/home-collage1.png', alt: 'Activiteiten collage 1' },
  { src: '/home-collage2.png', alt: 'Activiteiten collage 2' },
  { src: '/home-collage3.png', alt: 'Activiteiten collage 3' },
]
</script>

<template>
  <section>
    <!-- Titel -->
    <h1 class="text-4xl md:text-5xl font-bold mb-4">
      Welkom
    </h1>

    <!-- Zwarte lijn -->
    <div class="h-[3px] bg-black w-full mb-8"></div>

    <!-- Paragraaf 1 -->
    <p class="text-base text-gray-950 mb-4">
      Scouting Emma Groep te Renkum is een gemengde groep met een prachtige locatie midden in het bos bij Oranje Nassau’s Oord.
      Hier komen wij wekelijks samen voor o.a. bosspelen, speurtochten en het uitvoeren van verschillende Scoutingtechnieken.
      Er is dus altijd wat nieuws te beleven. En met dat jij ouder wordt, word je veel zelfstandiger en doet de leiding een stapje terug.
      Dat is de kern van scouting.
    </p>

    <p class="text-base text-gray-950 mb-4">
      Wij hebben:
    </p>

    <!-- Bullet list -->
    <ul class="list-disc pl-6 text-sm text-gray-950 mb-4">
      <li>Bevers (5 tot 7 jaar)</li>
      <li>Welpen (7 tot 11 jaar)</li>
      <li>Scouts (11 tot 15 jaar)</li>
      <li>Explorers (15 tot 18 jaar)</li>
      <li>Stam (vanaf 18 jaar)</li>
    </ul>

    <p class="text-base text-gray-950 mb-10">
      Dus voor iedere leeftijd hebben wij een leuke groep! Kom vooral eens langs om te kijken!
    </p>

    <!-- Carousel -->
    <ImageCarousel :images="images" :interval-ms="10000" />
  </section>
</template>
