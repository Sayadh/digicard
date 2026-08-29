<template>
  <!-- Docked bottom-right and only as wide as its buttons: with 2-3 icons a
       full-width centered pill was mostly empty space, and sitting right
       keeps it clear of page content and under the thumb.
       Deliberately NOT v-reveal — the directive's observer uses a negative
       bottom rootMargin that can clear a bottom-docked element entirely on
       taller viewports, leaving it stuck at opacity 0 (the "shows on some
       screens, missing on others" bug). The entrance animation lives on the
       inner pill instead. -->
  <div
    class="fixed right-0 max-w-full z-50 md:hidden"
    style="bottom: calc(1.25rem + env(safe-area-inset-bottom));"
  >
    <!-- Flush against the right edge: rounded on the left only, square and
         border-less on the right so it reads as attached to the screen rather
         than a pill floating with a sliver of page behind it. -->
    <div class="inline-flex items-center gap-1.5 py-1.5 pl-1.5 pr-2 bg-gradient-to-br from-hero-from/90 to-hero-to/90 backdrop-blur-xl rounded-l-full rounded-r-none border-y border-l border-hairline-dark shadow-[0_10px_40px_rgba(102,219,227,0.25)] animate-rise [animation-delay:300ms] [animation-fill-mode:both]">
      <a
        :href="telHref"
        :aria-label="t.dock.call"
        class="w-11 h-11 flex items-center justify-center rounded-full text-bone/80 hover:bg-bone/10 hover:text-mint-light transition-all duration-300 active:scale-90"
      >
        <PhoneIcon class="w-4 h-4" />
      </a>
      <a
        v-if="card!.contact.whatsapp"
        :href="waHref"
        target="_blank"
        rel="noopener"
        :aria-label="t.dock.whatsapp"
        class="w-11 h-11 flex items-center justify-center rounded-full text-bone/80 hover:bg-bone/10 hover:text-mint-light transition-all duration-300 active:scale-90"
      >
        <MessageCircleIcon class="w-4 h-4" />
      </a>
      <a
        href="#gift-card"
        :aria-label="t.dock.gift"
        class="flex items-center justify-center gap-2 bg-mint text-ink rounded-full font-medium text-2xs uppercase tracking-widest shadow-mint hover:bg-mint-light transition-all duration-300 active:scale-[0.97] w-11 h-11 min-[600px]:w-auto min-[600px]:h-auto min-[600px]:py-3 min-[600px]:px-5 animate-pulseglow min-[600px]:animate-none"
      >
        <GiftIcon class="w-4 h-4 min-[600px]:w-3.5 min-[600px]:h-3.5 shrink-0" />
        <span class="hidden min-[600px]:inline">{{ t.dock.gift }}</span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PhoneIcon, MessageCircleIcon, GiftIcon } from 'lucide-vue-next'

const { t } = useLocale()
const card = useCurrentCard()

// Via useCardLinks rather than hand-built hrefs: WhatsApp can live on a
// different number than the call line (contact.whatsappPhoneIntl), and a
// locally-built wa.me URL silently ignores that.
const { waLink, telLink } = useCardLinks()
const telHref = computed(() => telLink(card.value!.contact))
const waHref = computed(() => waLink(card.value!.contact))
</script>
