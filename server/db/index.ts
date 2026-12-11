import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import * as schema from './schema'

const url = process.env.DATABASE_URL!
const client = postgres(url, { ssl: url.includes('sslmode=require') ? 'require' : false })
export const db = drizzle(client, { schema })
