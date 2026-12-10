<script setup lang="ts">
import en from '~/locales/en.json'

const { loggedIn, user, fetch: fetchSession } = useUserSession()

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await fetchSession()
  await navigateTo('/')
}
</script>

<template>
  <header class="relative flex items-center justify-between px-6 py-4 border-b border-border bg-background">
    <span class="font-bold text-xl tracking-tight">{{ $t('header.logo') }}</span>

    <nav class="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-8">
      <LinkCollection
        :links="en.header.nav"
        link-class="text-sm font-medium hover:text-primary transition-colors"
      />
    </nav>

    <div class="flex items-center gap-2">
      <template v-if="loggedIn">
        <span class="text-sm text-muted-foreground">{{ user?.name }}</span>
        <Button variant="outline" size="sm" @click="logout">{{ $t('header.logout') }}</Button>
      </template>
      <Button v-else variant="outline" size="sm" as-child>
        <NuxtLink to="/login">{{ $t('header.login') }}</NuxtLink>
      </Button>
    </div>
  </header>
</template>
