<template>
  <section id="projects" class="relative bg-port-bg py-20 md:py-28 px-6 grain">
    <PortfolioSectionHeading
      :eyebrow="t.projects.eyebrow"
      :title="t.projects.title"
      class="mb-12 md:mb-16"
    />

    <div class="max-w-3xl mx-auto flex flex-col gap-6 md:gap-7">
      <article
        v-for="(project, i) in t.projects.items"
        :id="`project-${project.id}`"
        :key="project.id"
        class="group relative rounded-[22px] border border-port-border bg-port-card px-7 py-8 md:px-10 md:py-10 scroll-mt-6 overflow-hidden transition-colors duration-500 hover:border-port-gold/35"
        v-reveal="Math.min(80 + i * 40, 280)"
      >
        <!-- Oversized index numeral, set in the display serif and held at the
             edge of legibility — an editorial device that gives each entry
             weight without adding another box or border. -->
        <span
          class="pointer-events-none select-none absolute -top-5 right-4 font-luxury text-[5.5rem] md:text-[7rem] leading-none text-port-gold/[0.07] transition-colors duration-500 group-hover:text-port-gold/[0.12]"
          aria-hidden="true"
        >
          {{ String(i + 1).padStart(2, '0') }}
        </span>

        <div class="relative">
          <h3 class="font-luxury font-light text-[1.6rem] md:text-[1.9rem] leading-tight text-port-title">
            {{ project.title }}
          </h3>
          <span class="block mt-2 text-2xs font-mono uppercase tracking-widest text-port-gold/85">
            {{ project.tagline }}
          </span>

          <span class="block w-10 h-px bg-port-gold/35 my-5" aria-hidden="true" />

          <p class="text-sm text-port-text leading-[1.85] mb-6 max-w-xl">
            {{ project.description }}
          </p>

          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-2.5 mb-7">
            <li
              v-for="feature in project.features"
              :key="feature"
              class="flex items-start gap-2.5 text-2xs text-port-text/90"
            >
              <span class="mt-[7px] w-1 h-1 rotate-45 bg-port-gold/70 shrink-0" aria-hidden="true" />
              <span>{{ feature }}</span>
            </li>
          </ul>

          <!-- Gold rule that draws itself under the label on hover -->
          <a
            :href="projectHref(project)"
            :target="project.href ? '_blank' : undefined"
            :rel="project.href ? 'noopener' : undefined"
            class="group/cta inline-flex items-center gap-2.5 text-2xs font-mono uppercase tracking-widest2 text-port-gold hover:text-port-gold-light transition-colors duration-300"
          >
            <span class="relative py-0.5">
              {{ project.ctaLabel }}
              <span class="absolute left-0 -bottom-px h-px w-0 bg-port-gold-light transition-all duration-500 group-hover/cta:w-full" aria-hidden="true" />
            </span>
            <ArrowUpRightIcon class="w-3.5 h-3.5 transition-transform duration-500 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRightIcon } from 'lucide-vue-next'
import type { PortfolioProjectItem } from '#shared/cards'

const { t } = usePortfolioContent()
const card = useCurrentCard()
const { waLink } = useCardLinks()

function projectHref(project: PortfolioProjectItem): string {
  if (project.href) return project.href
  // No live link yet (e.g. a bespoke/commissioned offering) — hand off to a
  // WhatsApp inquiry pre-filled with the project name instead of a dead link.
  return waLink(card.value!.contact, t.value.projects.inquiryMessage(project.title))
}
</script>
