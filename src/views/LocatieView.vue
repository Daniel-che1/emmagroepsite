<!-- src/views/LocatieView.vue -->
<template>
  <section>
    <h1 class="text-4xl md:text-5xl font-bold mb-4">
      Locatie
    </h1>

    <div class="h-[3px] bg-black w-full mb-8"></div>

    <p class="text-base text-gray-950 mb-4">
      De twee gebouwen van de Emmagroep zijn gelegen in de bossen van “Oranje Nassau’s Oord” in
      Renkum. De gebouwen zijn uitsluitend te voet of per fiets te bereiken. Onze gebouwen zijn niet
      voor verhuur beschikbaar.
    </p>

    <p class="text-base text-gray-950 mb-4">
      Om een indicatie te kunnen geven waar onze clubgebouwen zich bevinden vind je hier een kaartje:
    </p>

    <div class="w-full h-96 rounded-lg overflow-hidden mb-8">
      <iframe
        class="w-full h-full"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2441.917513328353!2d5.7151636999999995!3d51.9779501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c7ac719bdc650f%3A0x36815cdeb73f0b79!2sScouting%20Emmagroep%20Renkum!5e0!3m2!1snl!2snl!4v1732628500000!5m2!1snl!2snl"
        style="border:0;"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>



    <h2 class="text-3xl md:text-4xl font-bold mb-4">
      Routebeschrijving
    </h2>

    <ul class="list-disc pl-6 text-sm text-gray-950 mb-8 space-y-2">
      <li>Ga bij de verkeerslichten aan de Wageningse kant Renkum binnen, de Dorpsstraat op.</li>
      <li>Sla na ongeveer 200 meter linksaf de Nieuweweg in.</li>
      <li>Sla na ongeveer 400 meter af de Kortenburg in.</li>
      <li>
        Sla na ongeveer 500 meter rechts af en parkeer op de parkeerplaats van de bossen van Oranje
        Nassau Oord.
      </li>
      <li>
        Loop verder naar het clubgebouw aan de hand van het bovenstaande kaartje: het gemakkelijkste
        is om het paadje langs het huis naast de parkeerplaats te nemen. Het voert tussen de dennen
        door, langs een vijver. Tot slot een stukje rechtdoor lopen en je bent bij de gebouwen.
      </li>
    </ul>

    <p class="text-base text-gray-950 mb-4">
      Eenmaal aangekomen zie je onze twee gebouwen.
    </p>

    <p class="text-base text-gray-950 mb-2 font-semibold">
      Zonnig Spoor – hier draaien de Bevers, Welpen, Explorers en Stam.
    </p>

    <img
      src="/zonnigspoor.png"
      alt="Zonnig Spoor het gebouw van de welpen, bevers, explorers en stam"
      class="w-full mx-auto mb-4"
    />

    <p class="text-base text-gray-950 mb-8 font-semibold">
      Goed Pad – hier draaien de Scouts.
    </p>

    <img
      src="/goedpad.png"
      alt="Goed Pad het gebouw van de scouts"
      class="w-full mx-auto mb-4"
    />

  </section>
</template>

<script setup lang="ts">
</script>
