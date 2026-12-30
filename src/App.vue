<script setup lang="ts">
import { RouterView } from 'vue-router'
import ProfileNavHeader from '@/components/ProfileNavHeader.vue'
import EpaperIcon from '@/components/icons/EpaperIcon.vue'
import { useTheme } from '@/composables/useTheme'

const { theme, setTheme } = useTheme()
</script>

<template>
  <div class="min-h-screen">
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <div
      class="w-full max-w-[68rem] mx-auto px-[clamp(1.25rem,5vw,4.5rem)] pt-[clamp(1.5rem,3vw,3rem)] pb-[clamp(3rem,5vw,5.5rem)] flex flex-col gap-[var(--space-section)]"
    >
      <div class="flex justify-end">
        <div
          role="group"
          aria-label="Color theme"
          class="inline-flex items-center p-1 rounded-full bg-[var(--color-toggle-track)] text-[length:var(--text-xs)]"
        >
          <button
            type="button"
            :aria-pressed="theme === 'light'"
            class="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full transition-colors cursor-pointer"
            :class="
              theme === 'light'
                ? 'bg-[var(--color-toggle-active)] text-[var(--color-ink)] font-semibold'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            "
            @click="setTheme('light')"
          >
            <EpaperIcon name="sun" />
            <span>Light</span>
          </button>
          <button
            type="button"
            :aria-pressed="theme === 'dark'"
            class="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full transition-colors cursor-pointer"
            :class="
              theme === 'dark'
                ? 'bg-[var(--color-toggle-active)] text-[var(--color-ink)] font-semibold'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            "
            @click="setTheme('dark')"
          >
            <EpaperIcon name="moon" />
            <span>Dark</span>
          </button>
        </div>
      </div>

      <ProfileNavHeader />

      <main id="main-content" tabindex="-1">
        <RouterView />
      </main>
    </div>
  </div>
</template>
