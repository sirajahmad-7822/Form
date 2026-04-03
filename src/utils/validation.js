const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value) {
  const v = (value ?? '').trim()
  return v.length > 0 && EMAIL_RE.test(v)
}

export function getEmailError(email, { touched, submitted }) {
  const show = touched || submitted
  if (!show) return ''
  const v = (email ?? '').trim()
  if (!v) return 'Email is required'
  if (!EMAIL_RE.test(v)) return 'Enter a valid email address'
  return ''
}

export function getPasswordError(password, { touched, submitted }) {
  const show = touched || submitted
  if (!show) return ''
  if (!(password ?? '').length) return 'Password is required'
  return ''
}

export function isLoginFormValid(email, password) {
  return isValidEmail(email) && (password ?? '').length > 0
}
