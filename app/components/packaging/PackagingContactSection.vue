<template>
  <!-- No bottom dock on this template, so no dock-sized bottom padding —
       that was leaving a screen's worth of empty black below the footer. -->
  <footer class="relative bg-eco-black px-5 pt-4 pb-10 md:pb-12 overflow-hidden">
    <div class="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_at_50%_100%,rgba(211,175,104,0.14),transparent_70%)] pointer-events-none" aria-hidden="true" />

    <div class="relative z-10 max-w-[clamp(20rem,92vw,46rem)] mx-auto text-center">
      <a
        :href="telHref"
        class="inline-flex items-center justify-center gap-3 w-full max-w-md py-4 px-7 rounded-full bg-gradient-to-b from-eco-gold-light to-eco-gold-dim text-eco-black font-semibold tracking-wide whitespace-nowrap text-[clamp(1rem,2.6vw_+_0.5rem,1.2rem)] shadow-[0_12px_34px_-10px_rgba(211,175,104,0.55)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] active:translate-y-0"
        :aria-label="`${t.contact.callLabel} — ${card!.contact.phoneDisplay}`"
        v-reveal
      >
        <PhoneIcon class="w-[1.05em] h-[1.05em] shrink-0" :stroke-width="1.75" />
        {{ card!.contact.phoneDisplay }}
      </a>

      <!-- Messaging apps, matching the flyer's three outlined chips -->
      <!-- One row at every width: three equal columns rather than a wrap, so
           Viber never drops onto a line of its own. -->
      <div class="mt-5 grid grid-cols-3 gap-2 sm:gap-2.5" v-reveal="80">
        <a
          v-for="channel in channels"
          :key="channel.label"
          :href="channel.href"
          target="_blank"
          rel="noopener"
          class="flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-eco-line bg-eco-panel px-2 py-2.5 text-[0.78rem] sm:text-sm text-eco-cream hover:border-eco-gold/60 hover:text-eco-gold-light transition-all duration-300 active:scale-[0.97]"
        >
          <component :is="channel.icon" class="w-4 h-4 text-eco-gold shrink-0" />
          {{ channel.label }}
        </a>
      </div>

      <div
        class="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs md:text-sm text-eco-cream/85"
        v-reveal="140"
      >
        <span v-if="card!.contact.address">{{ card!.contact.address }}</span>
        <span v-if="card!.contact.address && card!.contact.instagramUrl" class="text-eco-gold/40" aria-hidden="true">|</span>
        <a
          v-if="card!.contact.instagramUrl"
          :href="card!.contact.instagramUrl"
          target="_blank"
          rel="noopener"
          class="hover:text-eco-gold-light transition-colors"
        >
          {{ instagramHandle }}
        </a>
        <span v-if="card!.contact.email" class="text-eco-gold/40" aria-hidden="true">|</span>
        <a
          v-if="card!.contact.email"
          :href="`mailto:${card!.contact.email}`"
          class="hover:text-eco-gold-light transition-colors break-all"
        >
          {{ card!.contact.email }}
        </a>
      </div>

      <p class="mt-3 text-2xs md:text-xs leading-relaxed text-eco-muted">
        {{ t.contact.orderNote }}
      </p>

      <!-- Save-to-contacts, kept out of the flyer's visual language but still
           the one thing a digital card must offer that paper cannot. Sits
           above the copyright so the page doesn't end on a stray gap. -->
      <div class="mt-7 flex justify-center" v-reveal="180">
        <a
          :href="`/vcard/${card!.slug}`"
          class="inline-flex items-center gap-2.5 rounded-full border border-eco-line px-6 py-3 text-2xs uppercase tracking-widest text-eco-cream/90 hover:border-eco-gold/60 hover:text-eco-gold-light transition-all duration-300"
        >
          <UserPlusIcon class="w-3.5 h-3.5 text-eco-gold" />
          {{ saveContactLabel }}
        </a>
      </div>

      <div class="mt-7 w-10 h-px bg-eco-line mx-auto" aria-hidden="true" />
      <div class="mt-4 text-2xs uppercase tracking-widest2 text-eco-muted/70">
        &copy; {{ year }} {{ card!.brand.orgName }}
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PhoneIcon, MessageCircleIcon, SendIcon, PhoneCallIcon, UserPlusIcon } from 'lucide-vue-next'

const { t } = usePackagingContent()
const card = useCurrentCard()
const { telLink, waLink } = useCardLinks()

const saveContactLabel = 'Պահպանել կոնտակտներում'

const telHref = computed(() => telLink(card.value!.contact))

const channels = computed(() => {
  const c = card.value!.contact
  const list: Array<{ label: string; href: string; icon: unknown }> = []
  if (c.whatsapp) list.push({ label: t.value.contact.whatsapp, href: waLink(c), icon: MessageCircleIcon })
  if (c.telegramUrl) list.push({ label: t.value.contact.telegram, href: c.telegramUrl, icon: SendIcon })
  if (c.viberUrl) list.push({ label: t.value.contact.viber, href: c.viberUrl, icon: PhoneCallIcon })
  return list
})

const instagramHandle = computed(() => {
  const url = card.value!.contact.instagramUrl
  if (!url) return ''
  const handle = url.replace(/\/+$/, '').split('/').pop()
  return handle ? `@${handle}` : ''
})

const year = new Date().getFullYear()
</script>
