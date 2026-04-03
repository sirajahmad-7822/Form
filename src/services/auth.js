/**
 * Placeholder authentication — swap the body for a real fetch() to your API.
 *
 * Example:
 *   const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ email, password, rememberMe }),
 *   })
 */
export async function signIn({ email, password, rememberMe }) {
  await new Promise((resolve) => setTimeout(resolve, 1400))

  if (!email?.trim() || !password) {
    throw new Error('Invalid credentials')
  }

  return {
    token: 'placeholder-jwt',
    user: { email: email.trim() },
    rememberMe: Boolean(rememberMe),
  }
}
