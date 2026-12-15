import { loadEnv } from 'vite'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { categories, posts, subdomains } from '../../server/db/schema'

function db() {
  const { DATABASE_URL } = loadEnv('development', process.cwd(), '')
  const client = postgres(DATABASE_URL)
  return { db: drizzle(client), client }
}

export async function setup() {
  const { db: d, client } = db()

  await migrate(d, { migrationsFolder: './drizzle' })

  await d.delete(posts)
  await d.delete(categories)
  await d.delete(subdomains)

  const rows = await d
    .insert(subdomains)
    .values([
      { slug: 'alpha', name: 'Alpha Blog', cssVars: null, isPrimary: true },
      { slug: 'beta', name: 'Beta Blog', cssVars: '--primary: oklch(0.55 0.22 250)' },
      { slug: 'e2e-home', name: 'E2E Home', cssVars: null },
      { slug: 'e2e-auth', name: 'E2E Auth', cssVars: null },
      { slug: 'e2e-blog', name: 'E2E Blog', cssVars: null },
    ])
    .returning()

  const e2eBlog = rows.find(r => r.slug === 'e2e-blog')!

  const now = Date.now()
  const day = 86_400_000
  const [cat] = await d.insert(categories).values({ name: 'Test' }).returning()

  await d.insert(posts).values([
    {
      slug: 'e2e-published-post',
      title: 'E2E Published Post',
      body: 'This post is live.',
      publishedAt: new Date(now - day),
      categoryId: cat.id,
      subdomainId: e2eBlog.id,
    },
    {
      slug: 'e2e-future-post',
      title: 'E2E Future Post',
      body: 'Not yet published.',
      publishedAt: new Date(now + day),
      categoryId: cat.id,
      subdomainId: e2eBlog.id,
    },
  ])

  await client.end()
}

export async function teardown() {
  const { db: d, client } = db()
  await d.delete(posts)
  await d.delete(categories)
  await d.delete(subdomains)
  await client.end()
}
