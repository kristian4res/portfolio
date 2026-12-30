<script setup lang="ts">
import ProfileCard from './ProfileCard.vue'
import profilePic from '@/assets/profile-pic.jpg'
</script>

<template>
  <header
    class="flex flex-col sm:flex-row items-start sm:items-center gap-[clamp(1.5rem,3vw,2.5rem)]"
  >
    <img
      alt="Profile picture of Kristian Torres"
      class="block w-[var(--portrait-size)] h-[var(--portrait-size)] aspect-square shrink-0 rounded-sm object-cover object-center bg-[var(--color-surface-active)]"
      :src="profilePic"
      width="176"
      height="176"
      decoding="async"
    />
    <div class="min-w-0 max-w-[58ch]">
      <ProfileCard title="Kristian Torres">
        <p>
          <b>Software engineer.</b><br />
          I build full-stack applications, work with cloud infrastructure, apply DevSecOps
          principles, and genuinely enjoy the process.
        </p>
      </ProfileCard>
    </div>
  </header>
</template>
