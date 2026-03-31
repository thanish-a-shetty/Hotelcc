require('dotenv').config()

const { app } = require('./app')
const { ensureDbInitialized } = require('./db')

const port = Number(process.env.PORT || 3000)
const host = process.env.HOST || '0.0.0.0'

ensureDbInitialized()
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('DB initialization failed:', err)
  })
  .finally(() => {
    app.listen(port, host, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend listening on http://${host}:${port}`)
    })
  })

