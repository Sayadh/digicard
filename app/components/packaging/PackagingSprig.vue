<template>
  <!-- Photographic green leaf cut-out, shared by the hero corners and the
       partner panel. The line-art vector that briefly replaced it read as gold
       drawing rather than foliage; this is the brand's own leaf. -->
  <img
    :src="leafPath"
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const card = useCurrentCard()
const leafPath = computed(() => `/cards/${card.value!.slug}/leaf-a.png`)
</script>
