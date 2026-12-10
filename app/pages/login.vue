<script setup lang="ts">
const { fetch: fetchSession } = useUserSession()
const isDev = import.meta.dev
const username = ref('')
const password = ref('')
const error = ref('')

async function handleSubmit() {
  error.value = ''
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { username: username.value, password: password.value },
    })
    await fetchSession()
    await navigateTo('/dashboard')
  } catch {
    error.value = $t('pages.login.error')
  }
}
</script>

<template>
  <main class="flex flex-1 items-center justify-center py-20">
    <div class="flex flex-col gap-4 w-full max-w-sm">
      <h1 class="text-2xl font-semibold">{{ $t('pages.login.title') }}</h1>

      <Button variant="outline" as-child>
        <NuxtLink to="/auth/github" external>{{ $t('pages.login.github') }}</NuxtLink>
      </Button>
      <Button variant="outline" as-child>
        <NuxtLink to="/auth/google" external>{{ $t('pages.login.google') }}</NuxtLink>
      </Button>

      <template v-if="isDev">
        <div class="flex items-center gap-2 text-xs text-muted-foreground">
          <div class="flex-1 border-t border-border" />
          {{ $t('pages.login.orDev') }}
          <div class="flex-1 border-t border-border" />
        </div>

        <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <input
            v-model="username"
            type="text"
            :placeholder="$t('pages.login.username')"
            class="border border-input rounded-md px-3 py-2 bg-background text-sm"
            required
          />
          <input
            v-model="password"
            type="password"
            :placeholder="$t('pages.login.password')"
            class="border border-input rounded-md px-3 py-2 bg-background text-sm"
            required
          />
          <p v-if="error" class="text-destructive text-sm">{{ error }}</p>
          <Button type="submit">{{ $t('pages.login.submit') }}</Button>
        </form>
      </template>
    </div>
  </main>
</template>
