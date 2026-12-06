<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <h1 class="font-serif font-bold text-3xl sm:text-4xl tracking-tight text-[var(--ep-ink)]">
      {{ title }}
    </h1>
    <div
      class="text-base sm:text-lg leading-relaxed text-[var(--ep-ink-muted)] [&_b]:text-[var(--ep-ink)] [&_b]:font-semibold [&_strong]:text-[var(--ep-ink)] [&_strong]:font-semibold"
    >
      <slot />
    </div>
  </div>
</template>
