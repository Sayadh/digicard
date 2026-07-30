<template>
  <section class="relative bg-gradient-to-br from-hero-from to-hero-to text-bone overflow-hidden grain">
    <div class="absolute -top-16 -left-10 w-56 h-56 rounded-full bg-mint/10 blur-[90px] pointer-events-none" aria-hidden="true" />

    <!-- Organic deckle-edge transitions, matching Hero/Contacts — the light page
         flows into this block at the top and back out at the bottom. -->
    <svg class="absolute top-0 left-0 w-full h-8 text-bone -scale-y-100" viewBox="0 0 400 32" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
      <path d="M0 18 C 40 6, 70 28, 110 16 C 150 4, 180 26, 220 14 C 260 2, 290 24, 330 12 C 355 5, 380 16, 400 10 L400 32 L0 32 Z" />
    </svg>
    <svg class="absolute bottom-0 left-0 w-full h-8 text-bone" viewBox="0 0 400 32" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
      <path d="M0 18 C 40 6, 70 28, 110 16 C 150 4, 180 26, 220 14 C 260 2, 290 24, 330 12 C 355 5, 380 16, 400 10 L400 32 L0 32 Z" />
    </svg>

    <div class="relative z-10 py-12 md:py-20 px-6 max-w-[clamp(20rem,80vw,48rem)] mx-auto">
      <div class="text-center mb-10 md:mb-14" v-reveal>
        <h2 class="font-display text-[clamp(1.85rem,2vw_+_1.4rem,2.35rem)] leading-tight text-bone">
          {{ t.about.title }}
        </h2>
      </div>

      <div class="relative text-center max-w-[clamp(20rem,60vw,32rem)] mx-auto mb-10" v-reveal="100">
        <span class="absolute -top-10 left-1/2 -translate-x-1/2 font-display text-[7rem] leading-none text-ink/[0.22] select-none" aria-hidden="true">
          &ldquo;
        </span>
        <p class="relative font-display italic text-[clamp(1.25rem,2vw_+_0.9rem,1.5rem)] leading-snug text-bone">
          {{ t.about.quote }}
        </p>
      </div>

      <p class="text-sm text-bone leading-relaxed text-center max-w-[22rem] md:max-w-md mx-auto" v-reveal="160">
        {{ t.about.paragraph }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useLocale()
</script>
