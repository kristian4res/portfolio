<script setup lang="ts">
import ProfileCard from './ProfileCard.vue'
import profilePic from '@/assets/profile-pic.jpg'
</script>

<template>
  <header class="ep-surface group p-5 sm:p-7">
    <div
      class="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
    >
      <img
        alt="Profile picture of Kristian Torres"
        class="ep-plate-img block w-32 h-32 sm:w-36 sm:h-36 shrink-0 object-cover border-[1.5px] border-[var(--ep-border-strong)] bg-[var(--ep-surface-muted)]"
        :src="profilePic"
        width="144"
        height="144"
        decoding="async"
      />
      <div class="min-w-0 flex-1">
        <ProfileCard title="Kristian Torres">
          <p>
            <b>Software engineer. Problem solver. Always learning.</b><br />
            I build full-stack applications, work with cloud infrastructure, apply DevSecOps
            principles, and genuinely enjoy the process.
          </p>
        </ProfileCard>
      </div>
    </div>
  </header>
</template>
