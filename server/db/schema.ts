import { pgTable, serial, text, timestamp, integer, boolean } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

export const subdomains = pgTable('subdomains', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  cssVars: text('css_vars'),
  isPrimary: boolean('is_primary').notNull().default(false),
})

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
})

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  publishedAt: timestamp('published_at').notNull(),
  categoryId: integer('category_id')
    .notNull()
    .references(() => categories.id),
  subdomainId: integer('subdomain_id').references(() => subdomains.id),
})

export const subdomainsRelations = relations(subdomains, ({ many }) => ({
  posts: many(posts),
}))

export const categoriesRelations = relations(categories, ({ many }) => ({
  posts: many(posts),
}))

export const postsRelations = relations(posts, ({ one }) => ({
  category: one(categories, {
    fields: [posts.categoryId],
    references: [categories.id],
  }),
  subdomain: one(subdomains, {
    fields: [posts.subdomainId],
    references: [subdomains.id],
  }),
}))
