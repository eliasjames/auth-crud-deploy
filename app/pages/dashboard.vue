<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
const { user } = useUserSession()
</script>

<template>
  <main class="flex flex-1 items-center justify-center py-20">
    <p class="text-muted-foreground">{{ $t('pages.dashboard.title') }}: {{ user?.name }}</p>
  </main>
</template>
