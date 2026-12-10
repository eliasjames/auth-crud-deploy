export default defineEventHandler(async (event) => {
  const { username, password } = await readBody(event)
  if (username !== 'admin' || password !== 'password') {
    throw createError({ statusCode: 401, message: 'Invalid credentials' })
  }
  await setUserSession(event, { user: { id: 'admin', name: 'admin' } })
  return { ok: true }
})
