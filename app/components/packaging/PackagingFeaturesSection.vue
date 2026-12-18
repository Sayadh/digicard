<template>
  <section class="relative bg-eco-black px-5 pb-8">
    <div class="max-w-[clamp(20rem,92vw,46rem)] mx-auto">
      <!-- Production banner. The icon strip that used to sit above it moved
           into the partner panel, which already carried the same three
           selling points in longer form. -->
      <!-- Photo and caption sit side by side at every width, as on the flyer.
           The photo keeps a fixed share so the caption always has room. -->
      <div
        class="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-stretch rounded-2xl border border-eco-gold/25 bg-eco-panel overflow-hidden"
        v-reveal="80"
      >
        <img
          :src="productionPath"
          :alt="`${t.banner.line1} ${t.banner.line2}`"
          class="w-full h-full min-h-[5.5rem] sm:min-h-[7.5rem] object-cover"
          loading="lazy"
        />

        <!-- Type is deliberately small here: the banner's height is set by this
             column, and a short banner is what keeps the wide factory photo
             from being cropped down to a sliver. -->
        <div class="relative flex items-center px-3 py-4 sm:px-6 sm:py-5">
          <span class="absolute left-3 sm:left-6 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-eco-gold/70 to-transparent" aria-hidden="true" />
          <div class="pl-3 sm:pl-4">
            <p class="font-display text-[clamp(0.72rem,1.6vw_+_0.35rem,1.05rem)] leading-snug bg-gradient-to-b from-eco-gold-light to-eco-gold bg-clip-text text-transparent">
              {{ t.banner.line1 }}<br />{{ t.banner.line2 }}
            </p>
            <!-- Hand-drawn gold flourish, as on the flyer -->
            <svg class="mt-2 w-16 sm:w-28 h-2.5 text-eco-gold/80" viewBox="0 0 160 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 10 C 40 2, 120 1, 158 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { t } = usePackagingContent()
const card = useCurrentCard()

const productionPath = computed(() => `/cards/${card.value!.slug}/production.jpg`)
</script>
