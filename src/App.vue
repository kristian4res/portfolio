<script setup lang="ts">
import { RouterView } from 'vue-router'
import ProfileNavHeader from '@/components/ProfileNavHeader.vue'
import EpaperIcon from '@/components/icons/EpaperIcon.vue'
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <a href="#main-content" class="ep-skip-link">Skip to main content</a>

    <div class="border-b border-[var(--ep-border)] bg-[var(--ep-surface)]">
      <nav
        aria-label="Primary"
        class="max-w-3xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-4 sm:gap-6 font-mono text-sm">
          <a
            href="#featured"
            class="min-h-[44px] inline-flex items-center px-1 underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            Featured
          </a>
          <a
            href="#contact"
            class="min-h-[44px] inline-flex items-center px-1 underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          class="ep-btn px-3 py-1.5 font-mono text-xs sm:text-sm"
          :aria-pressed="theme === 'dark'"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <EpaperIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
          <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>
      </nav>
    </div>

    <div class="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-16 flex-1">
      <ProfileNavHeader />
      <main id="main-content" tabindex="-1" class="flex flex-col gap-10 mt-10">
        <RouterView />
      </main>
    </div>
  </div>
</template>
