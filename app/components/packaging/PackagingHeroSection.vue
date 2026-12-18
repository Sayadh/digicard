<template>
  <section class="relative overflow-hidden bg-eco-black px-5 pt-8 pb-8 md:pt-12">
    <!-- Warm vignette + soft gold bloom, echoing the printed flyer's lit-from-behind look -->
    <div class="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_50%_0%,rgba(211,175,104,0.16),transparent_70%)] pointer-events-none" aria-hidden="true" />
    <div class="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-eco-green/10 blur-[110px] pointer-events-none" aria-hidden="true" />
    <div class="absolute -bottom-16 -right-20 w-72 h-72 rounded-full bg-eco-gold/[0.07] blur-[110px] pointer-events-none" aria-hidden="true" />

    <!-- Green leaves framing both top corners, the left one mirrored, so the
         logo sits centred between them as on the reference. -->
    <PackagingSprig class="absolute -top-6 -left-8 w-36 md:w-52 h-auto -scale-x-100 pointer-events-none" />
    <PackagingSprig class="absolute -top-6 -right-8 w-36 md:w-52 h-auto pointer-events-none" />

    <div class="relative z-10 max-w-[clamp(20rem,92vw,46rem)] mx-auto">
      <!-- Rendered directly rather than behind useBrandLogo's availability
           check: that check only runs on the client, so the card's most
           prominent element would pop in after hydration. This template is
           brand-led and always ships a logo, so there is nothing to guard. -->
      <img
        :src="card!.brand.logoPath"
        :alt="card!.brand.orgName"
        class="w-[clamp(13rem,52vw,19rem)] h-auto mx-auto mb-9 md:mb-11"
        fetchpriority="high"
        v-reveal
      />

      <!-- Text left, product shot right once there is room; stacked on a
           phone, where a 55%-wide column would cramp both. -->
      <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] sm:items-center sm:gap-6">
        <div class="text-center" v-reveal="60">
          <h1 class="font-display font-semibold leading-[1.1] text-[clamp(1.85rem,6.5vw_+_0.4rem,3rem)] text-eco-cream">
            {{ t.hero.headlineLine1 }}<br />{{ t.hero.headlineLine2 }}
          </h1>

          <span class="block w-24 h-px bg-gradient-to-r from-eco-gold/20 via-eco-gold to-eco-gold/20 my-5 mx-auto" aria-hidden="true" />

          <p class="text-[clamp(0.85rem,1.8vw_+_0.5rem,1.05rem)] leading-relaxed text-eco-cream/70 max-w-xs mx-auto">
            {{ t.hero.subline }}
          </p>
        </div>

        <!-- The photo's own backdrop is near-black, so it melts into the
             section instead of sitting in a visible box. -->
        <img
          :src="bagsPath"
          :alt="`${t.hero.headlineLine1} ${t.hero.headlineLine2}`"
          class="w-full h-auto mt-8 sm:mt-0 rounded-xl sm:rounded-none"
          loading="eager"
          fetchpriority="high"
          v-reveal="120"
        />
      </div>

      <a
        :href="telHref"
        class="mt-9 inline-flex items-center justify-center gap-3 w-full max-w-sm py-4 px-7 rounded-full bg-gradient-to-b from-eco-gold-light to-eco-gold-dim text-eco-black font-semibold tracking-wide whitespace-nowrap text-[clamp(0.95rem,2.4vw_+_0.5rem,1.15rem)] shadow-[0_12px_34px_-10px_rgba(211,175,104,0.55)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] active:translate-y-0"
        :aria-label="`${t.hero.cta} — ${card!.contact.phoneDisplay}`"
        v-reveal="180"
      >
        <PhoneIcon class="w-[1.05em] h-[1.05em] shrink-0" :stroke-width="1.75" />
        {{ card!.contact.phoneDisplay }}
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PhoneIcon } from 'lucide-vue-next'

const { t } = usePackagingContent()
const card = useCurrentCard()
const { telLink } = useCardLinks()

const bagsPath = computed(() => `/cards/${card.value!.slug}/bags.jpg`)
const telHref = computed(() => telLink(card.value!.contact))
</script>
