<script setup lang="ts">
const { data: sub } = await useSubdomain()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground" :style="sub?.cssVars">
    <AppHeader />
    <slot />
    <AppFooter />
  </div>
</template>
