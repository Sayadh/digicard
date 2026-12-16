<template>
  <section class="relative overflow-hidden bg-eco-black px-5 pt-10 pb-8 md:pt-14 md:pb-12">
    <!-- Warm vignette + soft gold bloom, echoing the printed flyer's lit-from-behind look -->
    <div class="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_50%_0%,rgba(211,175,104,0.16),transparent_70%)] pointer-events-none" aria-hidden="true" />
    <div class="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-eco-green/10 blur-[110px] pointer-events-none" aria-hidden="true" />
    <div class="absolute -bottom-16 -right-20 w-72 h-72 rounded-full bg-eco-gold/[0.07] blur-[110px] pointer-events-none" aria-hidden="true" />

    <!-- The flyer's botanical sprigs, cut from the flyer itself and dropped
         into the same two corners it uses. Sits under the content (z-0) and
         is held well below full opacity so it stays atmosphere, not clutter. -->
    <img
      :src="sprigLarge"
      alt=""
      aria-hidden="true"
      class="absolute -top-4 -right-8 w-[clamp(9rem,42vw,16rem)] h-auto pointer-events-none select-none"
    />
    <img
      :src="sprigLarge"
      alt=""
      aria-hidden="true"
      class="absolute -top-8 -left-14 w-[clamp(7rem,30vw,11rem)] h-auto opacity-80 -scale-x-100 rotate-[14deg] pointer-events-none select-none"
    />

    <div class="relative z-10 max-w-[clamp(20rem,92vw,46rem)] mx-auto text-center">
      <img
        v-if="logoAvailable"
        :src="logoPath"
        :alt="card!.brand.orgName"
        class="w-full max-w-[clamp(15rem,62vw,22rem)] h-auto mx-auto mb-7 md:mb-9"
        v-reveal
      />

      <!-- Sized so each of the two lines fits on one row even at 320px —
           at the previous size both wrapped, turning the headline into four
           ragged lines instead of the flyer's balanced two. -->
      <h1
        class="font-display font-semibold uppercase leading-[1.18] tracking-tight text-[clamp(1.1rem,4.35vw_+_0.15rem,2.35rem)] bg-gradient-to-b from-eco-gold-light via-eco-gold to-eco-gold-dim bg-clip-text text-transparent"
        v-reveal="60"
      >
        <span class="block [text-wrap:balance]">{{ t.hero.headlineLine1 }}</span>
        <span class="block [text-wrap:balance]">{{ t.hero.headlineLine2 }}</span>
      </h1>

      <!-- Separated tag row, as on the flyer -->
      <div
        class="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[clamp(0.7rem,1.6vw_+_0.45rem,0.85rem)] text-eco-cream/85"
        v-reveal="120"
      >
        <template v-for="(tag, i) in t.hero.tags" :key="tag">
          <span>{{ tag }}</span>
          <span v-if="i < t.hero.tags.length - 1" class="text-eco-gold/45" aria-hidden="true">|</span>
        </template>
      </div>

      <div class="mt-8 md:mt-10" v-reveal="180">
        <img
          :src="bagsPath"
          :alt="t.hero.headlineLine1"
          class="w-full h-auto rounded-2xl"
          loading="eager"
        />
      </div>

      <a
        :href="telHref"
        class="mt-8 inline-flex items-center justify-center gap-3 w-full max-w-sm py-4 px-7 rounded-full bg-gradient-to-b from-eco-gold-light to-eco-gold-dim text-eco-black font-bold text-[clamp(0.9rem,2.2vw_+_0.5rem,1.05rem)] shadow-[0_12px_34px_-10px_rgba(211,175,104,0.55)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] active:translate-y-0"
        v-reveal="220"
      >
        <PhoneIcon class="w-4 h-4 shrink-0" />
        {{ t.hero.cta }} — {{ card!.contact.phoneDisplay }}
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { PhoneIcon } from 'lucide-vue-next'

const { t } = usePackagingContent()
const card = useCurrentCard()
const { telLink } = useCardLinks()

const { available: logoAvailable, check: checkLogo, path: logoPath } = useBrandLogo()
onMounted(checkLogo)

const bagsPath = computed(() => `/cards/${card.value!.slug}/bags.jpg`)
const sprigLarge = computed(() => `/cards/${card.value!.slug}/leaf-a.png`)
const telHref = computed(() => telLink(card.value!.contact))
</script>
