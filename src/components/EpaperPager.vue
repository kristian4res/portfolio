<script setup lang="ts">
import { computed, ref } from 'vue'
import EpaperIcon from './icons/EpaperIcon.vue'

const props = withDefaults(
  defineProps<{
    total: number
    modelValue: number
    regionLabel?: string
    itemLabels?: string[]
  }>(),
  {
    regionLabel: 'Paged items',
    itemLabels: () => [],
  },
)

const emit = defineEmits<{
  'update:modelValue': [index: number]
}>()

const touchStartX = ref<number | null>(null)

const currentPageNumber = computed(() => props.modelValue + 1)

function goTo(index: number): void {
  if (props.total <= 0) return
  const wrapped = ((index % props.total) + props.total) % props.total
  emit('update:modelValue', wrapped)
}

function goPrev(): void {
  goTo(props.modelValue - 1)
}

function goNext(): void {
  goTo(props.modelValue + 1)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    goPrev()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    goNext()
  }
}

function handleTouchStart(event: TouchEvent): void {
  touchStartX.value = event.changedTouches[0]?.clientX ?? null
}

function handleTouchEnd(event: TouchEvent): void {
  if (touchStartX.value === null) return
  const endX = event.changedTouches[0]?.clientX
  if (typeof endX !== 'number') return

  const deltaX = endX - touchStartX.value
  touchStartX.value = null

  if (Math.abs(deltaX) >= 40) {
    if (deltaX > 0) {
      goPrev()
    } else {
      goNext()
    }
  }
}

function getPageButtonLabel(index: number): string {
  const title = props.itemLabels[index]
  return title
    ? `Page ${index + 1} of ${props.total}: ${title}`
    : `Page ${index + 1} of ${props.total}`
}
</script>

<template>
  <div
    role="region"
    :aria-label="regionLabel"
    aria-roledescription="paged reader"
    class="flex flex-col gap-4"
    @keydown="handleKeydown"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
  >
    <p class="sr-only" aria-live="polite">
      {{ getPageButtonLabel(modelValue) }}
    </p>

    <div>
      <slot :currentIndex="modelValue" />
    </div>

    <nav
      v-if="total > 1"
      aria-label="Page navigation"
      class="flex flex-wrap items-center justify-between gap-3 pt-1"
    >
      <button
        type="button"
        class="ep-btn px-3 font-mono text-sm"
        aria-label="Previous item"
        @click="goPrev"
      >
        <EpaperIcon name="arrow-left" />
        <span>Prev</span>
      </button>

      <div
        class="flex flex-wrap items-center justify-center gap-1.5"
        role="group"
        aria-label="Pages"
      >
        <button
          v-for="page in total"
          :key="page"
          type="button"
          class="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] px-2 border font-mono text-xs font-semibold transition-colors cursor-pointer"
          :class="
            page - 1 === modelValue
              ? 'bg-[var(--ep-ink)] text-[var(--ep-bg)] border-[var(--ep-border-strong)]'
              : 'bg-[var(--ep-surface)] text-[var(--ep-ink)] border-[var(--ep-border)] hover:bg-[var(--ep-surface-muted)] hover:border-[var(--ep-border-strong)]'
          "
          :aria-label="getPageButtonLabel(page - 1)"
          :aria-current="page - 1 === modelValue ? 'page' : undefined"
          @click="goTo(page - 1)"
        >
          {{ page }}
        </button>
      </div>

      <div class="flex items-center gap-3 ml-auto sm:ml-0">
        <span
          class="font-mono text-xs tracking-wider text-[var(--ep-ink-muted)] hidden sm:inline"
          aria-hidden="true"
        >
          {{ String(currentPageNumber).padStart(2, '0') }}/{{ String(total).padStart(2, '0') }}
        </span>
        <button
          type="button"
          class="ep-btn px-3 font-mono text-sm"
          aria-label="Next item"
          @click="goNext"
        >
          <span>Next</span>
          <EpaperIcon name="arrow-right" />
        </button>
      </div>
    </nav>
  </div>
</template>
