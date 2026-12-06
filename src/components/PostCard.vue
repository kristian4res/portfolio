<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import EpaperIcon from './icons/EpaperIcon.vue'
import { getSafeExternalUrl } from '@/utils/url'

const props = defineProps({
  postTitle: {
    type: String,
    required: true,
  },
  buttonLink: {
    type: String,
    required: true,
  },
  coverImage: {
    type: String,
    default:
      'https://images.unsplash.com/photo-1453365607868-7deed8cc7d26?q=80&w=3570&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  coverImageAlt: {
    type: String,
    default: 'A Japanese shiba inu dog',
  },
  showImage: {
    type: Boolean,
    default: true,
  },
})

const imageFailed = ref(false)
const safeHref = computed(() => getSafeExternalUrl(props.buttonLink))

watch(
  () => props.coverImage,
  () => {
    imageFailed.value = false
  },
)

function handleImageError(): void {
  imageFailed.value = true
}
</script>

<template>
  <article
    class="ep-surface group grid grid-cols-1 md:grid-cols-[240px_1fr] overflow-hidden w-full h-full"
  >
    <!-- Absolute-positioned image prevents intrinsic photo aspect ratio from shifting layout -->
    <div
      class="relative aspect-[16/10] md:aspect-auto md:min-h-[240px] md:h-full bg-[var(--ep-surface-muted)] border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-[var(--ep-border-strong)] overflow-hidden flex items-center justify-center"
    >
      <template v-if="showImage">
        <img
          v-if="!imageFailed"
          class="ep-plate-img absolute inset-0 w-full h-full object-cover"
          :alt="coverImageAlt"
          :src="coverImage"
          decoding="async"
          referrerpolicy="no-referrer"
          @error="handleImageError"
        />
        <p v-else class="p-4 text-center font-mono text-xs text-[var(--ep-ink-muted)] m-0">
          {{ coverImageAlt }}
        </p>
      </template>
    </div>

    <div class="p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
      <div class="flex flex-col gap-3">
        <h3 class="font-serif font-bold text-xl sm:text-2xl leading-snug text-[var(--ep-ink)]">
          {{ postTitle }}
        </h3>
        <p class="m-0 text-base leading-relaxed text-[var(--ep-ink-muted)] break-words">
          <slot></slot>
        </p>
      </div>

      <div class="flex pt-1">
        <a
          :href="safeHref"
          target="_blank"
          rel="noopener noreferrer"
          class="ep-btn ep-btn-primary w-full sm:w-auto"
        >
          <span>Find out more</span>
          <EpaperIcon name="external" />
        </a>
      </div>
    </div>
  </article>
</template>
