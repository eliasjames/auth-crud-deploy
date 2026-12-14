import { db } from '../../db/index'
import { posts, categories } from '../../db/schema'
import { and, eq, lte } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const sub = event.context.subdomain

  const rows = await db
    .select({
      slug: posts.slug,
      title: posts.title,
      publishedAt: posts.publishedAt,
      categoryName: categories.name,
    })
    .from(posts)
    .innerJoin(categories, eq(posts.categoryId, categories.id))
    .where(and(lte(posts.publishedAt, new Date()), eq(posts.subdomainId, sub.id)))
    .orderBy(posts.publishedAt)

  return rows
})
