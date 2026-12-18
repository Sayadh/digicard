<template>
  <section class="relative bg-eco-black px-5 pb-8">
    <div
      class="relative max-w-[clamp(20rem,92vw,46rem)] mx-auto rounded-2xl border border-eco-line bg-eco-panel px-5 py-6 md:px-8 md:py-8 overflow-hidden"
      v-reveal
    >
      <!-- Same line-art sprig as the hero, mirrored across two corners. This
           replaced a photographic cut-out taken from the 703px flyer, which
           was the last soft asset left on the card. -->
      <PackagingSprig class="absolute -top-6 -left-8 w-24 md:w-28 h-auto opacity-70 -scale-x-100 rotate-[8deg] pointer-events-none" />
      <PackagingSprig class="absolute -bottom-6 -right-8 w-24 md:w-28 h-auto opacity-70 rotate-180 pointer-events-none" />

      <h2 class="relative text-center font-display font-semibold uppercase tracking-wide text-[clamp(1.05rem,2.6vw_+_0.6rem,1.4rem)] bg-gradient-to-b from-eco-gold-light to-eco-gold-dim bg-clip-text text-transparent">
        {{ t.partner.title }}
      </h2>

      <p class="relative mt-3 text-center text-sm md:text-[0.95rem] leading-relaxed text-eco-cream/90">
        {{ t.partner.intro }}
      </p>

      <!-- The selling points that used to sit in their own icon strip above
           this panel; each keeps its own icon, so the information arrives once
           instead of twice. -->
      <ul class="relative mt-5 flex flex-col gap-2.5">
        <li
          v-for="feature in t.features"
          :key="feature.label"
          class="flex items-start gap-2.5 text-sm md:text-[0.95rem] leading-relaxed text-eco-cream/90"
        >
          <component :is="icons[feature.icon]" class="w-4 h-4 shrink-0 mt-[3px] text-eco-green" :stroke-width="1.75" aria-hidden="true" />
          <span>
            {{ feature.label }}<template v-if="feature.detail"> — {{ feature.detail }}</template>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Leaf, ShieldCheck, Gift, Printer, Recycle } from 'lucide-vue-next'
import type { PackagingFeatureIcon } from '#shared/cards'

const { t } = usePackagingContent()

const icons: Record<PackagingFeatureIcon, unknown> = {
  leaf: Leaf,
  shield: ShieldCheck,
  gift: Gift,
  printer: Printer,
  recycle: Recycle
}
</script>
