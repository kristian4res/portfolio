<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <h1
      class="text-[length:var(--text-h1)] font-semibold tracking-tight leading-[1.08] text-[var(--color-ink)]"
    >
      {{ title }}
    </h1>
    <div
      class="text-[length:var(--text-base)] leading-[1.65] text-[var(--color-ink-muted)] [&_b]:text-[var(--color-ink)] [&_b]:font-semibold [&_strong]:text-[var(--color-ink)] [&_strong]:font-semibold"
    >
      <slot />
    </div>
  </div>
</template>
