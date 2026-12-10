<script setup lang="ts">
import en from '~/locales/en.json'
</script>

<template>
  <footer class="border-t border-border bg-background py-6">
    <nav class="flex justify-center gap-8">
      <LinkCollection
        :links="en.footer.nav"
        link-class="text-sm text-muted-foreground hover:text-primary transition-colors"
      />
    </nav>
  </footer>
</template>
