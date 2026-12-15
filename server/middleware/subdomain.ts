import { db } from '../db/index'
import { subdomains } from '../db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const devSlug = getHeader(event, 'x-subdomain') ?? getQuery(event).subdomain as string | undefined
  const host = getHeader(event, 'host') ?? ''
  const slug = devSlug ?? host.split('.')[0]

  let [row] = await db.select().from(subdomains).where(eq(subdomains.slug, slug)).limit(1)

  if (!row) {
    if (devSlug) throw createError({ statusCode: 404, message: `Subdomain "${slug}" not found` })
    ;[row] = await db.select().from(subdomains).where(eq(subdomains.isPrimary, true)).limit(1)
    if (!row) throw createError({ statusCode: 404, message: 'No primary subdomain configured' })
  }

  event.context.subdomain = row
})
