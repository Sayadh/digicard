<template>
  <!-- One heading treatment for every section, so the page has a single
       editorial voice instead of six slightly different ones. -->
  <div class="text-center">
    <PortfolioRule class="mb-6" v-reveal />
    <span
      class="block text-2xs font-mono uppercase tracking-widest2 text-port-gold/80 mb-4"
      v-reveal="60"
    >
      {{ eyebrow }}
    </span>
    <h2
      class="font-luxury font-light text-[clamp(1.9rem,3vw_+_1.2rem,2.9rem)] leading-[1.15] tracking-[0.01em] text-port-title"
      v-reveal="100"
    >
      {{ title }}
    </h2>
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow: string; title: string }>()
</script>
