import { db } from '../../db/index'
import { posts, categories } from '../../db/schema'
import { lte } from 'drizzle-orm'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async () => {
  const rows = await db
    .select({
      slug: posts.slug,
      title: posts.title,
      publishedAt: posts.publishedAt,
      categoryName: categories.name,
    })
    .from(posts)
    .innerJoin(categories, eq(posts.categoryId, categories.id))
    .where(lte(posts.publishedAt, new Date()))
    .orderBy(posts.publishedAt)

  return rows
})
