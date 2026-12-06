<script setup lang="ts">
defineProps<{
  heading: string
  sectionId?: string
}>()
</script>

<template>
  <section
    :id="sectionId"
    class="flex flex-col gap-4 pb-10 border-b border-[var(--ep-border)] last:border-b-0 last:pb-0 scroll-mt-6"
  >
    <h2 class="font-serif font-bold text-2xl sm:text-3xl tracking-tight text-[var(--ep-ink)]">
      {{ heading }}
    </h2>
    <div class="flex flex-col gap-4 w-full">
      <slot></slot>
    </div>
  </section>
</template>
