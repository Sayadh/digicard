<template>
  <section class="relative bg-port-bg py-20 md:py-28 px-6 overflow-hidden grain">
    <div class="absolute top-1/4 -right-20 w-72 h-72 rounded-full bg-port-gold/[0.05] blur-[120px] pointer-events-none" aria-hidden="true" />

    <div class="relative max-w-5xl mx-auto">
      <PortfolioSectionHeading
        :eyebrow="t.why.eyebrow"
        :title="t.why.title"
        class="mb-12 md:mb-16"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 max-w-3xl mx-auto">
        <div
          v-for="(item, i) in t.why.items"
          :key="item.title"
          v-reveal="Math.min(80 + i * 50, 280)"
          class="group"
        >
          <!-- Thin ring instead of a filled tile: lighter, and it lets the
               page breathe between the four points. -->
          <span class="relative inline-flex items-center justify-center w-12 h-12 rounded-full border border-port-gold/30 text-port-gold mb-5 transition-all duration-500 group-hover:border-port-gold/70">
            <span class="absolute inset-[3px] rounded-full border border-port-gold/15 transition-opacity duration-500 group-hover:opacity-0" aria-hidden="true" />
            <component :is="icons[i % icons.length]" class="w-[18px] h-[18px]" />
          </span>

          <h3 class="font-luxury font-light text-[1.3rem] leading-snug text-port-title mb-2.5">
            {{ item.title }}
          </h3>
          <span class="block w-8 h-px bg-port-gold/30 mb-3.5" aria-hidden="true" />
          <p class="text-sm text-port-text leading-[1.85]">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { UserCheck, Palette, Zap, TrendingUp } from 'lucide-vue-next'

const { t } = usePortfolioContent()
const icons = [UserCheck, Palette, Zap, TrendingUp]
</script>
