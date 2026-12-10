<script setup lang="ts">
interface Link {
  to: string
  label: string
}

defineProps<{
  links: Link[]
  linkClass?: string
}>()
</script>

<template>
  <NuxtLink
    v-for="link in links"
    :key="link.to"
    :to="link.to"
    :class="linkClass"
  >{{ link.label }}</NuxtLink>
</template>
