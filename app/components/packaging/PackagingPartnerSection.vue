<template>
  <section class="relative bg-eco-black px-5 pb-8">
    <div
      class="relative max-w-[clamp(20rem,92vw,46rem)] mx-auto rounded-2xl border border-eco-line bg-eco-panel px-5 py-6 md:px-8 md:py-8 overflow-hidden"
      v-reveal
    >
      <!-- The flyer's own photographed sprigs, cut out of it, rather than a
           flat vector leaf — same foliage, so the card reads as the same
           piece of design. Mirrored across the two corners for balance. -->
      <img
        :src="sprigSmall"
        alt=""
        aria-hidden="true"
        class="absolute -top-5 -left-7 w-20 md:w-24 h-auto rotate-[18deg] pointer-events-none select-none"
      />
      <img
        :src="sprigSmall"
        alt=""
        aria-hidden="true"
        class="absolute -bottom-5 -right-7 w-20 md:w-24 h-auto -rotate-[162deg] pointer-events-none select-none"
      />

      <h2 class="relative text-center font-display font-semibold uppercase tracking-wide text-[clamp(1.05rem,2.6vw_+_0.6rem,1.4rem)] bg-gradient-to-b from-eco-gold-light to-eco-gold-dim bg-clip-text text-transparent">
        {{ t.partner.title }}
      </h2>

      <p class="relative mt-3 text-center text-sm md:text-[0.95rem] leading-relaxed text-eco-cream/90">
        {{ t.partner.intro }}
      </p>

      <ul class="relative mt-5 flex flex-col gap-2.5">
        <li
          v-for="bullet in t.partner.bullets"
          :key="bullet"
          class="flex items-start gap-2.5 text-sm md:text-[0.95rem] leading-relaxed text-eco-cream/90"
        >
          <LeafIcon class="w-4 h-4 shrink-0 mt-[3px] text-eco-green" aria-hidden="true" />
          <span>{{ bullet }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Leaf as LeafIcon } from 'lucide-vue-next'

const { t } = usePackagingContent()
const card = useCurrentCard()

// Bullet markers stay a vector leaf — a photographed one at 16px is mush.
// Same sprig as the hero, scaled down. The separate small crop it used to
// pull from was only 34x57px in the flyer, so it turned to mush here.
const sprigSmall = computed(() => `/cards/${card.value!.slug}/leaf-a.png`)
</script>
