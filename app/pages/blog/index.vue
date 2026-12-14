<template>
  <main class="mx-auto max-w-2xl px-4 py-12">
    <h1 class="mb-8 text-3xl font-bold">{{ $t('pages.blog.title') }}</h1>
    <p v-if="!posts?.length" class="text-muted-foreground">
      {{ $t('pages.blog.empty') }}
    </p>
    <ul v-else class="space-y-6">
      <li
        v-for="post in posts"
        :key="post.slug"
        class="rounded-lg border p-5 transition-colors hover:bg-muted/40"
      >
        <NuxtLink :to="`/blog/${post.slug}`">
          <p class="mb-1 text-xs text-muted-foreground">
            {{ post.categoryName }} ·
            {{ new Date(post.publishedAt).toLocaleDateString() }}
          </p>
          <h2 class="text-lg font-semibold leading-snug">{{ post.title }}</h2>
          <span class="mt-2 inline-block text-sm text-primary">
            {{ $t('pages.blog.readMore') }} →
          </span>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>

<script setup lang="ts">
const { data: posts } = await useFetch('/api/blog', useSubdomainFetchOpts())
</script>
