<template>
  <!-- No bottom dock on this template, so no dock-sized bottom padding. -->
  <footer class="relative bg-port-bg text-port-title pt-16 pb-12 md:pt-20 md:pb-14 px-6 grain">
    <div class="max-w-lg mx-auto flex flex-col items-center text-center">
      <span
        class="font-luxury font-light uppercase text-xl tracking-[0.18em] pl-[0.18em] bg-gradient-to-b from-port-gold-light via-port-gold to-port-gold-deep bg-clip-text text-transparent mb-3"
        v-reveal
      >
        {{ card!.brand.orgName }}
      </span>
      <p class="text-2xs uppercase tracking-widest2 text-port-text mb-7" v-reveal="60">
        {{ t.footer.tagline }}
      </p>

      <nav class="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 mb-7 text-2xs text-port-text" v-reveal="100">
        <template v-for="(project, i) in t.projects.items" :key="project.id">
          <a :href="`#project-${project.id}`" class="hover:text-port-gold-light transition-colors">{{ project.title }}</a>
          <span v-if="i < t.projects.items.length - 1" class="text-port-border">&middot;</span>
        </template>
      </nav>

      <PortfolioRule class="mb-6" />

      <div class="text-2xs uppercase tracking-widest2 text-port-text/60">
        &copy; {{ year }} {{ card!.brand.orgName }}
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = usePortfolioContent()
const card = useCurrentCard()
const year = new Date().getFullYear()
</script>
