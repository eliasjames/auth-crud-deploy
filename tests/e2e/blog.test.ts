import { describe, it, expect, beforeAll } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'
import { fileURLToPath } from 'node:url'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { categories, posts } from '../../server/db/schema'

const DATABASE_URL = process.env.DATABASE_URL!

describe('blog', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../..', import.meta.url)),
  })

  beforeAll(async () => {
    const client = postgres(DATABASE_URL)
    const db = drizzle(client)

    await migrate(db, { migrationsFolder: './drizzle' })

    await db.delete(posts)
    await db.delete(categories)

    const now = Date.now()
    const day = 86_400_000

    const [cat] = await db.insert(categories).values({ name: 'Test' }).returning()

    await db.insert(posts).values([
      {
        slug: 'e2e-published-post',
        title: 'E2E Published Post',
        body: 'This post is live.',
        publishedAt: new Date(now - day),
        categoryId: cat.id,
      },
      {
        slug: 'e2e-future-post',
        title: 'E2E Future Post',
        body: 'Not yet published.',
        publishedAt: new Date(now + day),
        categoryId: cat.id,
      },
    ])

    await client.end()
  })

  it('renders /blog and lists published posts', async () => {
    const html = await $fetch('/blog')
    expect(html).toContain('E2E Published Post')
    expect(html).not.toContain('E2E Future Post')
  })

  it('renders a published post detail page', async () => {
    const html = await $fetch('/blog/e2e-published-post')
    expect(html).toContain('E2E Published Post')
    expect(html).toContain('This post is live.')
  })

  it('returns 404 for a future-dated post', async () => {
    let status = 0
    try {
      await $fetch('/api/blog/e2e-future-post')
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(404)
  })

  it('returns 404 for a non-existent slug', async () => {
    let status = 0
    try {
      await $fetch('/api/blog/does-not-exist')
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(404)
  })
})
