<script setup lang="ts">
const { data: sub } = await useSubdomain()
useHead({
  style: computed(() =>
    sub.value?.cssVars ? [{ children: `:root { ${sub.value.cssVars} }` }] : []
  ),
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground">
    <AppHeader />
    <slot />
    <AppFooter />
  </div>
</template>
