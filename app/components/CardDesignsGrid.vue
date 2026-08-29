<template>
  <div v-if="showcase" ref="rootEl" class="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
    <div v-for="(item, i) in cards" :key="item.id" class="group [perspective:1400px]">
      <!-- Soft contact shadow — quietly strengthens on hover/flip, never a hard drop shadow -->
      <div class="relative">
        <div
          class="absolute inset-x-3 top-4 bottom-0 bg-ink/10 rounded-2xl blur-xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          :class="{ 'opacity-100': flipStates[i]?.flipped }"
          aria-hidden="true"
        />

        <div
          class="relative w-full aspect-[1066/594] rounded-2xl outline-none transition-transform duration-300 ease-out cursor-pointer group-hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-mint-light focus-visible:ring-offset-2 focus-visible:ring-offset-bone"
          :class="{ '-translate-y-1': flipStates[i]?.flipped }"
          role="button"
          tabindex="0"
          :aria-pressed="Boolean(flipStates[i]?.flipped)"
          :aria-label="`${item.alt} — ${showcase.flipHint}`"
          @click="toggle(i)"
          @keydown.enter.prevent="toggle(i)"
          @keydown.space.prevent="toggle(i)"
        >
          <div
            class="relative w-full h-full rounded-2xl [transform-style:preserve-3d] transition-transform ease-[cubic-bezier(0.22,1,0.36,1)] duration-[800ms] will-change-transform"
            :style="{ transform: flipStates[i]?.flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }"
          >
            <!-- Front -->
            <div class="absolute inset-0 rounded-2xl overflow-hidden border border-hairline bg-paper [backface-visibility:hidden]">
              <img
                :src="item.front"
                :alt="item.alt"
                class="absolute inset-0 w-full h-full object-cover"
                width="1066"
                height="594"
                loading="lazy"
                draggable="false"
              />
            </div>
            <!-- Back -->
            <div class="absolute inset-0 rounded-2xl overflow-hidden border border-hairline bg-paper [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <img
                :src="item.back"
                :alt="item.alt"
                class="absolute inset-0 w-full h-full object-cover"
                width="1066"
                height="594"
                loading="lazy"
                draggable="false"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Auto-cycling 3D flip grid for a client's real printed card artwork
// (business card / gift card / discount card, each a front+back PNG pair
// registered as card.cardDesigns in shared/cards/<slug>.ts). Embedded inside
// GiftCardSection — purely presentational, no heading of its own, no server
// calls, nothing here can affect any other section.
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { cardDesignPaths } from '#shared/cards'

interface ShowcaseCard {
  id: string
  front: string
  back: string
  alt: string
  /** Stagger offset (ms) for this card's turn in the auto-sequence. */
  delay: number
}

interface FlipState {
  flipped: boolean
  /** While Date.now() < this, the auto-scheduler leaves this card alone —
   *  set whenever the visitor manually flips it, so their action doesn't
   *  get immediately overridden by the next scheduled step. */
  overrideUntil: number
}

// Timing, all in ms — kept as named constants so the whole rhythm of the
// sequence reads in one place instead of being scattered through setTimeouts.
const STAGGER = 1000
const INITIAL_DELAY = 3000
const BACK_DURATION = 4000
const CYCLE_PAUSE = 3000
const OVERRIDE_MS = 8000

const { t, locale } = useLocale()
const card = useCurrentCard()

// Throws early (matching the useLocale/useLuxuryContent/usePortfolioContent
// pattern already used across this codebase) if a card ever ships
// cardDesigns without matching cardShowcase text for the active locale —
// a silent blank grid would be a much worse failure mode than a clear
// dev-time error.
const showcase = computed(() => {
  if (!card.value?.cardDesignCount) return null
  const content = t.value.cardShowcase
  if (!content) {
    throw new Error(`CardDesignsGrid: card "${card.value.slug}" has cardDesignCount but no content.cardShowcase text for locale "${locale.value}".`)
  }
  return content
})

const cards = computed<ShowcaseCard[]>(() => {
  const c = card.value
  if (!c?.cardDesignCount) return []
  // Paths come from the shared naming convention, not per-card config —
  // see cardDesignPaths() in shared/cards/types.ts.
  const designs = cardDesignPaths(c.slug, c.cardDesignCount, c.cardDesignExt)
  const items = showcase.value?.items ?? []
  return designs.map((design, i) => ({
    id: design.id,
    front: design.front,
    back: design.back,
    alt: items[i] ?? c.brand.orgName,
    delay: i * STAGGER
  }))
})

const flipStates = ref<FlipState[]>([])
watch(
  cards,
  (list) => {
    flipStates.value = list.map((_, i) => flipStates.value[i] ?? { flipped: false, overrideUntil: 0 })
  },
  { immediate: true }
)

function setFlipped(i: number, value: boolean) {
  const state = flipStates.value[i]
  if (!state) return
  if (Date.now() < state.overrideUntil) return
  state.flipped = value
}

function toggle(i: number) {
  const state = flipStates.value[i]
  if (!state) return
  state.flipped = !state.flipped
  state.overrideUntil = Date.now() + OVERRIDE_MS
}

function resetToFront() {
  flipStates.value.forEach((s) => {
    s.flipped = false
    s.overrideUntil = 0
  })
}

// --- Auto-cycle scheduling --------------------------------------------
// A fresh chain of setTimeouts per cycle (not setInterval) so the whole
// chain can be torn down atomically from one clearTimers() call — no
// half-fired interval ticks to reason about when visibility changes.
let timers: ReturnType<typeof setTimeout>[] = []
let cycleActive = false

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function scheduleCycle() {
  clearTimers()
  const list = cards.value
  if (!list.length) return

  list.forEach((item, i) => {
    const flipInAt = INITIAL_DELAY + item.delay
    const flipOutAt = flipInAt + BACK_DURATION
    timers.push(setTimeout(() => setFlipped(i, true), flipInAt))
    timers.push(setTimeout(() => setFlipped(i, false), flipOutAt))
  })

  const lastDelay = list[list.length - 1]?.delay ?? 0
  const cycleLength = INITIAL_DELAY + lastDelay + BACK_DURATION + CYCLE_PAUSE
  timers.push(
    setTimeout(() => {
      if (cycleActive) scheduleCycle()
    }, cycleLength)
  )
}

function startAutoplay() {
  if (cycleActive) return
  cycleActive = true
  resetToFront()
  scheduleCycle()
}

function stopAutoplay() {
  cycleActive = false
  clearTimers()
}

// --- Gating: on-screen + tab focused + motion preference ----------------
const rootEl = ref<HTMLElement | null>(null)
const isIntersecting = ref(false)
const isTabVisible = ref(true)
const prefersReducedMotion = ref(false)

let observer: IntersectionObserver | null = null
let motionQuery: MediaQueryList | null = null

function updateAutoplay() {
  const shouldRun = isIntersecting.value && isTabVisible.value && !prefersReducedMotion.value
  if (shouldRun) startAutoplay()
  else stopAutoplay()
}

function onVisibilityChange() {
  isTabVisible.value = !document.hidden
  updateAutoplay()
}

function onMotionChange(e: MediaQueryListEvent) {
  prefersReducedMotion.value = e.matches
  updateAutoplay()
}

onMounted(() => {
  if (!import.meta.client) return

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotionChange)

  document.addEventListener('visibilitychange', onVisibilityChange)

  if (rootEl.value) {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        isIntersecting.value = entry.isIntersecting
        updateAutoplay()
      },
      { threshold: 0.35 }
    )
    observer.observe(rootEl.value)
  }
})

onBeforeUnmount(() => {
  stopAutoplay()
  observer?.disconnect()
  observer = null
  motionQuery?.removeEventListener('change', onMotionChange)
  if (import.meta.client) document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>
