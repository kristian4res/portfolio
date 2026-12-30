<script setup lang="ts">
defineProps<{
  heading: string
  sectionId?: string
}>()
</script>

<template>
  <section :id="sectionId" class="flex flex-col gap-6 sm:gap-8 scroll-mt-6">
    <h2
      class="text-[length:var(--text-h2)] font-semibold tracking-tight leading-tight text-[var(--color-ink)]"
    >
      {{ heading }}
    </h2>
    <div class="flex flex-col gap-6 sm:gap-8 w-full">
      <slot></slot>
    </div>
  </section>
</template>
