<template>
  <!-- Vertical rhythm is tuned so the whole introduction — mark, name, role,
       bio and the contact CTA — lands inside one phone screen. When the
       content outgrew the viewport the flex centring had no slack left, which
       is what pushed the language tabs hard against the monogram. -->
  <section class="relative min-h-[100svh] md:min-h-[94vh] flex flex-col overflow-hidden bg-port-bg text-port-title px-6 pt-6 pb-9 grain">
    <!-- Light, never symmetrical: one gold bloom high right, a cooler one low
         left, and a faint centre vignette so the empty field reads as
         composed negative space rather than an unfinished page. -->
    <div class="absolute -top-28 -right-20 w-80 h-80 rounded-full bg-port-gold/10 blur-[120px] pointer-events-none" aria-hidden="true" />
    <div class="absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-port-gold/[0.05] blur-[110px] pointer-events-none" aria-hidden="true" />
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_32%,rgba(212,175,55,0.055),transparent_62%)] pointer-events-none" aria-hidden="true" />

    <!-- Inset gold frame — the oldest trick in fine print, and the fastest way
         to make a screen feel like a pressed card rather than a web page. -->
    <div class="absolute inset-3 md:inset-5 border border-port-hairline rounded-[20px] pointer-events-none" aria-hidden="true" />

    <div class="relative z-10 flex justify-center" v-reveal>
      <LanguageSwitch />
    </div>

    <!-- pt here is a floor: even with zero slack the mark never touches the tabs -->
    <div class="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-lg mx-auto w-full pt-7">
      <img
        v-if="logoAvailable"
        :src="logoPath"
        :alt="t.hero.name"
        class="w-20 h-20 md:w-24 md:h-24 rounded-full mb-8 border border-port-gold/30 object-cover"
        v-reveal="40"
      />

      <!-- No logo file for this card, so the mark is typographic: the initial
           set in the display serif inside a double ring. -->
      <div
        v-else
        class="relative w-16 h-16 md:w-20 md:h-20 mb-6 flex items-center justify-center"
        v-reveal="40"
        aria-hidden="true"
      >
        <span class="absolute inset-0 rounded-full border border-port-gold/35" />
        <span class="absolute inset-[5px] rounded-full border border-port-gold/18" />
        <span class="font-luxury text-[1.8rem] md:text-[2.25rem] leading-none pt-1 bg-gradient-to-b from-port-gold-light via-port-gold to-port-gold-deep bg-clip-text text-transparent">
          {{ initial }}
        </span>
      </div>

      <h1
        class="font-luxury font-light uppercase text-[clamp(2.2rem,6vw_+_0.9rem,4.5rem)] leading-[1.02] tracking-[0.1em] md:tracking-[0.13em] pl-[0.1em] bg-gradient-to-b from-port-gold-light via-port-gold to-port-gold-deep bg-clip-text text-transparent"
        v-reveal="90"
      >
        {{ t.hero.name }}
      </h1>

      <PortfolioRule class="mt-5 mb-4" v-reveal="130" />

      <p
        class="text-2xs md:text-xs font-mono uppercase tracking-[0.2em] md:tracking-widest2 text-port-gold/85 leading-relaxed max-w-sm mb-5"
        v-reveal="160"
      >
        {{ t.hero.role }}
      </p>

      <p class="text-[0.84rem] md:text-[0.95rem] text-port-text leading-[1.7] md:leading-[1.85] max-w-md mb-8" v-reveal="200">
        {{ t.hero.bio }}
      </p>

      <a
        href="#contact"
        class="group inline-flex items-center justify-center gap-3 bg-gradient-to-b from-port-gold-light to-port-gold text-port-bg py-3.5 px-9 rounded-full font-semibold text-2xs uppercase tracking-widest2 shadow-[0_14px_38px_-12px_rgba(212,175,55,0.55)] hover:shadow-[0_18px_46px_-10px_rgba(212,175,55,0.65)] hover:-translate-y-0.5 transition-all duration-500 active:scale-[0.98] active:translate-y-0"
        v-reveal="240"
      >
        {{ t.hero.ctaContacts }}
        <ArrowRightIcon class="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" />
      </a>
    </div>

    <!-- Scroll cue: a drawn hairline, no icon -->
    <div class="relative z-10 flex justify-center pt-5" aria-hidden="true">
      <span class="w-px h-7 md:h-10 bg-gradient-to-b from-port-gold/45 to-transparent animate-drift" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ArrowRightIcon } from 'lucide-vue-next'

const { t } = usePortfolioContent()
const { available: logoAvailable, check: checkLogo, path: logoPath } = useBrandLogo()
onMounted(checkLogo)

const initial = computed(() => t.value.hero.name.trim().charAt(0))
</script>
