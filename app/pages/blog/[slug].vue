<template>
  <main class="mx-auto max-w-2xl px-4 py-12">
    <NuxtLink to="/blog" class="mb-6 inline-block text-sm text-muted-foreground hover:underline">
      ← {{ $t('pages.blog.title') }}
    </NuxtLink>
    <article v-if="post">
      <p class="mb-2 text-xs text-muted-foreground">
        {{ $t('pages.blog.category') }}: {{ post.categoryName }} ·
        {{ $t('pages.blog.published') }}:
        {{ new Date(post.publishedAt).toLocaleDateString() }}
      </p>
      <h1 class="mb-6 text-3xl font-bold">{{ post.title }}</h1>
      <p class="leading-relaxed">{{ post.body }}</p>
    </article>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: post, error } = await useFetch(`/api/blog/${route.params.slug}`, useSubdomainFetchOpts())
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, message: 'Post not found' })
}
</script>
