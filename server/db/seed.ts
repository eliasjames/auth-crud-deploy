import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { categories, posts } from './schema.ts'

const client = postgres(process.env.DATABASE_URL!)
const db = drizzle(client)

const now = Date.now()
const day = 86_400_000

await db.delete(posts)
await db.delete(categories)

const [tech, lifestyle, news] = await db
  .insert(categories)
  .values([{ name: 'Technology' }, { name: 'Lifestyle' }, { name: 'News' }])
  .returning()

await db.insert(posts).values([
  {
    slug: 'getting-started-with-nuxt-4',
    title: 'Getting Started with Nuxt 4',
    body: 'Nuxt 4 brings a redesigned directory structure and improved performance...',
    publishedAt: new Date(now - 7 * day),
    categoryId: tech.id,
  },
  {
    slug: 'drizzle-orm-a-practical-guide',
    title: 'Drizzle ORM: A Practical Guide',
    body: 'Drizzle is a lightweight TypeScript ORM with a SQL-first approach...',
    publishedAt: new Date(now - 3 * day),
    categoryId: tech.id,
  },
  {
    slug: 'simple-living-in-a-complex-world',
    title: 'Simple Living in a Complex World',
    body: 'Decluttering your digital and physical space can have surprising benefits...',
    publishedAt: new Date(now - 14 * day),
    categoryId: lifestyle.id,
  },
  {
    slug: 'weekly-roundup',
    title: 'Weekly Roundup',
    body: 'Here is what happened this week in the world of open source...',
    publishedAt: new Date(now - 1 * day),
    categoryId: news.id,
  },
  {
    slug: 'coming-soon-what-to-expect-next-month',
    title: 'Coming Soon: What to Expect Next Month',
    body: 'We have exciting announcements planned — stay tuned!',
    publishedAt: new Date(now + 7 * day),
    categoryId: news.id,
  },
])

await client.end()
console.log('Seed complete.')
