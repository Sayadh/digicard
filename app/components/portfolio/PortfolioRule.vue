<template>
  <!-- Classical centred rule: a hairline fading in from both sides to a small
       lozenge. Used instead of a plain border between movements of the page,
       because a full-width line reads as a UI divider, this reads as
       typography. -->
  <div class="flex items-center justify-center gap-3" aria-hidden="true">
    <span class="h-px w-10 md:w-14 bg-gradient-to-r from-transparent to-port-gold/50" />
    <span class="w-[5px] h-[5px] rotate-45 border border-port-gold/70" />
    <span class="h-px w-10 md:w-14 bg-gradient-to-l from-transparent to-port-gold/50" />
  </div>
</template>
