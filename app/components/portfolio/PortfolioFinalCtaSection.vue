<template>
  <section class="relative bg-port-card py-24 md:py-32 px-6 border-t border-port-border overflow-hidden grain">
    <div class="absolute -bottom-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-port-gold/[0.07] blur-[130px] pointer-events-none" aria-hidden="true" />

    <div class="relative max-w-lg mx-auto text-center">
      <PortfolioRule class="mb-6" v-reveal />
      <span class="text-2xs font-mono uppercase tracking-widest2 text-port-gold/80 block mb-5" v-reveal="60">
        {{ t.finalCta.eyebrow }}
      </span>
      <h2 class="font-luxury font-light text-[clamp(2rem,3.2vw_+_1.3rem,3.1rem)] leading-[1.18] text-port-title mb-5" v-reveal="100">
        {{ t.finalCta.title }}
      </h2>
      <p class="text-sm md:text-[0.95rem] text-port-text leading-[1.85] mb-10" v-reveal="140">
        {{ t.finalCta.body }}
      </p>

      <div class="flex flex-col sm:flex-row gap-3 justify-center" v-reveal="180">
        <a
          :href="`mailto:${card!.contact.email}`"
          class="group inline-flex items-center justify-center gap-2.5 bg-gradient-to-b from-port-gold-light to-port-gold text-port-bg py-3.5 px-8 rounded-full font-semibold text-2xs uppercase tracking-widest2 shadow-[0_12px_34px_-12px_rgba(212,175,55,0.5)] hover:shadow-[0_16px_40px_-10px_rgba(212,175,55,0.6)] hover:-translate-y-0.5 transition-all duration-500 active:scale-[0.98] active:translate-y-0"
        >
          <MailIcon class="w-3.5 h-3.5" />
          {{ t.finalCta.discuss }}
        </a>
        <a
          v-if="card!.contact.whatsapp"
          :href="waHref"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center justify-center gap-2.5 border border-port-border text-port-title/90 py-3.5 px-8 rounded-full font-medium text-2xs uppercase tracking-widest2 hover:border-port-gold/50 hover:text-port-gold-light transition-all duration-500 active:scale-[0.98]"
        >
          <MessageCircleIcon class="w-3.5 h-3.5" />
          {{ t.finalCta.whatsapp }}
        </a>
        <a
          :href="telHref"
          class="inline-flex items-center justify-center gap-2.5 border border-port-border text-port-title/90 py-3.5 px-8 rounded-full font-medium text-2xs uppercase tracking-widest2 hover:border-port-gold/50 hover:text-port-gold-light transition-all duration-500 active:scale-[0.98]"
        >
          <PhoneIcon class="w-3.5 h-3.5" />
          {{ t.finalCta.call }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { MailIcon, MessageCircleIcon, PhoneIcon } from 'lucide-vue-next'

const { t } = usePortfolioContent()
const card = useCurrentCard()
const { waLink, telLink } = useCardLinks()

const waHref = computed(() => waLink(card.value!.contact))
const telHref = computed(() => telLink(card.value!.contact))
</script>
