<template>
  <section v-if="SHOW_PRICING" class="relative bg-eco-black px-5 pb-8">
    <div class="max-w-[clamp(20rem,92vw,46rem)] mx-auto flex flex-col gap-5">
      <div
        v-for="(tier, ti) in visibleTiers"
        :key="tier.title"
        class="rounded-2xl border border-eco-line bg-eco-panel px-4 py-5 md:px-7 md:py-7"
        v-reveal="Math.min(60 + ti * 60, 180)"
      >
        <!-- Kept to a single line: these titles read as one phrase, and the
             break landed mid-parenthesis. The size is tied to the viewport so
             the longest title still fits a 360px screen. -->
        <h2 class="text-center font-display font-semibold uppercase tracking-tight overflow-hidden text-[clamp(0.72rem,3.2vw,1.3rem)] bg-gradient-to-b from-eco-gold-light to-eco-gold-dim bg-clip-text text-transparent">
          <span class="block whitespace-nowrap">{{ tier.title }}</span>
          <span v-if="tier.titleLine2" class="block whitespace-nowrap">{{ tier.titleLine2 }}</span>
        </h2>
        <p v-if="tier.note" class="mt-1.5 text-center text-2xs md:text-xs text-eco-cream/75">
          {{ tier.note }}
        </p>

        <!-- Two tables: with printing / without. Side by side once there's
             room, stacked on a phone — the flyer's two-up layout would make
             eight columns of prices unreadable at 360px. -->
        <div
          class="mt-5 grid grid-cols-1 gap-5"
          :class="tier.tables.length > 1 ? 'md:grid-cols-2' : 'max-w-xl mx-auto'"
        >
          <div v-for="table in tier.tables" :key="table.title">
            <h3 class="text-center font-display text-[0.95rem] md:text-base text-eco-gold mb-2.5">
              {{ table.title }}
            </h3>

            <div class="overflow-hidden rounded-lg border border-eco-line">
              <table class="w-full border-collapse text-center">
                <caption class="sr-only">{{ tier.title }} {{ tier.titleLine2 }} — {{ table.title }}</caption>
                <thead>
                  <tr class="bg-gradient-to-b from-eco-gold-light to-eco-gold-dim">
                    <th
                      v-for="col in tier.columns"
                      :key="col"
                      scope="col"
                      class="px-1.5 py-1.5 text-[0.62rem] sm:text-[0.7rem] font-semibold text-eco-black whitespace-nowrap"
                    >
                      {{ col }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(row, ri) in table.rows"
                    :key="row.size"
                    :class="ri % 2 ? 'bg-eco-panel' : 'bg-eco-panel-soft'"
                  >
                    <th
                      scope="row"
                      class="px-1.5 py-2 text-[0.68rem] sm:text-xs font-normal text-eco-cream whitespace-nowrap border-t border-eco-line"
                    >
                      {{ row.size }}
                    </th>
                    <td
                      v-for="(price, pi) in row.prices"
                      :key="pi"
                      class="px-1.5 py-2 text-[0.68rem] sm:text-xs text-eco-cream/90 whitespace-nowrap border-t border-eco-line"
                    >
                      {{ price }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <p v-if="tier.footnote" class="mt-4 text-center text-2xs md:text-xs text-eco-cream/70">
          {{ tier.footnote }}
        </p>
      </div>

      <!-- Conditions / fine print -->
      <ul
        class="rounded-2xl border border-eco-line bg-eco-panel px-5 py-5 md:px-7 flex flex-col gap-2"
        v-reveal="120"
      >
        <li
          v-for="note in t.pricing.notes"
          :key="note"
          class="flex items-start gap-2.5 text-2xs md:text-xs leading-relaxed text-eco-cream/80"
        >
          <span class="mt-[7px] w-1 h-1 rounded-full bg-eco-gold shrink-0" aria-hidden="true" />
          <span>{{ note }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * Temporarily hidden at the client's request: the price tables and the
 * conditions list are off the page until the new prices are confirmed.
 * Flip this to `true` to bring all three blocks back — nothing else was
 * removed, and the price data still lives in the card definition.
 */
const SHOW_PRICING = true

const { t } = usePackagingContent()

/** Tiers marked `hidden` are parked, not deleted — their prices stay in the
 *  card definition so bringing one back is a one-line change. */
const visibleTiers = computed(() => t.value.pricing.tiers.filter((tier) => !tier.hidden))
</script>
