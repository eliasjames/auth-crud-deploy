import { db } from '../../db/index'
import { posts, categories } from '../../db/schema'
import { and, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 404, message: 'Not found' })

  const sub = event.context.subdomain

  const [row] = await db
    .select({
      slug: posts.slug,
      title: posts.title,
      body: posts.body,
      publishedAt: posts.publishedAt,
      categoryName: categories.name,
    })
    .from(posts)
    .innerJoin(categories, eq(posts.categoryId, categories.id))
    .where(and(eq(posts.slug, slug), eq(posts.subdomainId, sub.id)))
    .limit(1)

  if (!row || row.publishedAt > new Date()) {
    throw createError({ statusCode: 404, message: 'Not found' })
  }

  return row
})
