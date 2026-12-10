import { version } from '../../package.json'

export default defineEventHandler(async (event) => {
  await requireUserSession(event)
  return { version }
})
