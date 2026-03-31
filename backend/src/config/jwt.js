require('dotenv').config()

let warned = false

function getJwtSecret() {
  const secret = process.env.JWT_SECRET
  if (secret && secret.trim()) return secret

  if (!warned) {
    warned = true
    // eslint-disable-next-line no-console
    console.warn(
      'JWT_SECRET is not set. Using a temporary development secret. Set JWT_SECRET in backend/.env.',
    )
  }

  return 'dev-temporary-secret-change-me'
}

module.exports = { getJwtSecret }

