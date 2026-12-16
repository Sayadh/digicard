<template>
  <section class="relative bg-port-card py-20 md:py-28 px-6 border-y border-port-border grain">
    <div class="max-w-3xl mx-auto">
      <PortfolioSectionHeading
        :eyebrow="t.capabilities.eyebrow"
        :title="t.capabilities.title"
        class="mb-12 md:mb-16"
      />

      <!-- A hairline-separated index rather than ten bordered tiles. Ten boxes
           of equal weight read as a feature matrix; a ruled list reads as a
           table of contents, which is the tone this card wants. -->
      <ul class="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-12">
        <li
          v-for="(item, i) in t.capabilities.items"
          :key="item"
          v-reveal="Math.min(80 + i * 25, 320)"
          class="group flex items-center gap-4 py-4 border-b border-port-border/70 transition-colors duration-500 hover:border-port-gold/30"
        >
          <span class="font-mono text-2xs text-port-gold/55 tabular-nums shrink-0 transition-colors duration-500 group-hover:text-port-gold">
            {{ String(i + 1).padStart(2, '0') }}
          </span>
          <component
            :is="icons[i % icons.length]"
            class="w-4 h-4 text-port-gold/70 shrink-0 transition-colors duration-500 group-hover:text-port-gold"
            aria-hidden="true"
          />
          <span class="text-sm text-port-text leading-snug transition-colors duration-500 group-hover:text-port-title">
            {{ item }}
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Globe, Layers, Contact, Ticket, QrCode, Code2, LayoutDashboard, Presentation, Languages, TrendingUp } from 'lucide-vue-next'

const { t } = usePortfolioContent()

const icons = [Globe, Layers, Contact, Ticket, QrCode, Code2, LayoutDashboard, Presentation, Languages, TrendingUp]
</script>
