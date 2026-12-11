import { db } from '../../db/index'
import { posts, categories } from '../../db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 404, message: 'Not found' })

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
    .where(eq(posts.slug, slug))
    .limit(1)

  if (!row || row.publishedAt > new Date()) {
    throw createError({ statusCode: 404, message: 'Not found' })
  }

  return row
})
