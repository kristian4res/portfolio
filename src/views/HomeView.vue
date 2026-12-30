<script setup lang="ts">
import { ref } from 'vue'
import PageSection from '@/components/PageSection.vue'
import ContentParagraph from '@/components/ContentParagraph.vue'
import { featuredItems } from '@/data/featured'
import { getSafeExternalUrl } from '@/utils/url'

const externalLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kristian4res/',
  },
  {
    label: 'GitHub',
    href: 'https://www.github.com/kristian4res/',
  },
  {
    label: 'Blog',
    href: 'https://a-developers-journal.hashnode.dev/?source=top_nav_blog_home',
  },
]

const rssHref = `${import.meta.env.BASE_URL}rss.xml`

const activeIndex = ref(0)
const openMobileId = ref<number | null>(featuredItems[0]?.id ?? null)

function selectDesktop(index: number): void {
  activeIndex.value = index
}

function toggleMobile(id: number): void {
  openMobileId.value = openMobileId.value === id ? null : id
}

function handleDesktopListKeydown(event: KeyboardEvent): void {
  const total = featuredItems.length
  if (total === 0) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % total
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + total) % total
  }
}
</script>

<template>
  <div class="w-full flex flex-col gap-[var(--space-section)]">
    <PageSection heading="Featured" section-id="featured">
      <div class="flex flex-col gap-1 -mt-4 sm:-mt-5">
        <ContentParagraph>Some projects I've worked on throughout my journey</ContentParagraph>
      </div>

      <div
        class="hidden md:grid md:grid-cols-[minmax(280px,36%)_1fr] gap-[clamp(2rem,4.5vw,4.5rem)] items-start"
      >
        <div
          role="group"
          aria-label="Featured projects"
          class="flex flex-col gap-1 -mx-3"
          @keydown="handleDesktopListKeydown"
        >
          <button
            v-for="(item, index) in featuredItems"
            :key="item.id"
            type="button"
            :aria-current="index === activeIndex ? 'true' : undefined"
            class="text-left py-2.5 px-3 min-h-[44px] rounded-sm flex items-baseline gap-3 text-[length:var(--text-sm)] leading-snug transition-colors cursor-pointer"
            :class="
              index === activeIndex
                ? 'bg-[var(--color-surface-active)] text-[var(--color-ink)] font-semibold'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            "
            @click="selectDesktop(index)"
          >
            <span
              class="tabular-nums text-[length:var(--text-xs)] shrink-0"
              :class="
                index === activeIndex ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-faint)]'
              "
            >
              {{ index + 1 }}.
            </span>
            <span>{{ item.title }}</span>
          </button>
        </div>

        <div class="grid pt-1" aria-live="polite">
          <article
            v-for="(item, index) in featuredItems"
            :key="item.id"
            data-detail-slide
            class="col-start-1 row-start-1 flex flex-col gap-5"
            :class="index === activeIndex ? 'z-10' : 'invisible pointer-events-none'"
            :aria-hidden="index !== activeIndex ? 'true' : undefined"
            :inert="index !== activeIndex"
          >
            <h3
              class="text-[length:var(--text-h3)] font-semibold tracking-tight leading-snug text-[var(--color-ink)]"
            >
              {{ item.title }}
            </h3>
            <p
              class="text-[length:var(--text-base)] leading-[1.7] text-[var(--color-ink-muted)] max-w-[54ch] m-0"
            >
              {{ item.content }}
            </p>
            <div class="pt-1">
              <a
                :href="getSafeExternalUrl(item.link)"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link text-[length:var(--text-sm)] font-medium inline-flex items-center min-h-[44px]"
              >
                Find out more
              </a>
            </div>
          </article>
        </div>
      </div>

      <div class="flex flex-col gap-1 -mx-3 md:hidden">
        <div
          v-for="(item, index) in featuredItems"
          :key="item.id"
          class="rounded-sm transition-colors"
          :class="openMobileId === item.id ? 'bg-[var(--color-surface-active)]' : ''"
        >
          <button
            type="button"
            :aria-expanded="openMobileId === item.id"
            :aria-controls="`mobile-item-${item.id}`"
            class="w-full text-left py-2.5 px-3 min-h-[44px] flex items-baseline gap-3 text-[length:var(--text-sm)] leading-snug cursor-pointer"
            :class="
              openMobileId === item.id
                ? 'text-[var(--color-ink)] font-semibold'
                : 'text-[var(--color-ink)]'
            "
            @click="toggleMobile(item.id)"
          >
            <span
              class="tabular-nums text-[length:var(--text-xs)] shrink-0"
              :class="
                openMobileId === item.id
                  ? 'text-[var(--color-ink)]'
                  : 'text-[var(--color-ink-faint)]'
              "
            >
              {{ index + 1 }}.
            </span>
            <span>{{ item.title }}</span>
          </button>

          <div
            v-if="openMobileId === item.id"
            :id="`mobile-item-${item.id}`"
            class="pl-9 pr-3 pb-4 pt-1 flex flex-col gap-3"
          >
            <p
              class="text-[length:var(--text-sm)] leading-[1.68] text-[var(--color-ink-muted)] m-0"
            >
              {{ item.content }}
            </p>
            <div>
              <a
                :href="getSafeExternalUrl(item.link)"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link inline-flex items-center min-h-[44px] text-[length:var(--text-sm)] font-medium"
              >
                Find out more
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageSection>

    <footer
      aria-label="Contact links"
      class="flex flex-wrap items-center gap-x-8 gap-y-2 text-[length:var(--text-sm)] font-medium"
    >
      <a
        v-for="link in externalLinks"
        :key="link.label"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="text-link inline-flex items-center min-h-[44px]"
      >
        {{ link.label }}
      </a>
      <a
        :href="rssHref"
        type="application/rss+xml"
        class="text-link inline-flex items-center min-h-[44px]"
      >
        RSS
      </a>
    </footer>
  </div>
</template>
