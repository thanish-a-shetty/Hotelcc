const fs = require('fs')
const path = require('path')
const { Pool } = require('pg')

require('dotenv').config()

function getDbConfig() {
  const {
    DATABASE_URL,
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASSWORD,
    DB_NAME,
  } = process.env

  if (DATABASE_URL) {
    return { connectionString: DATABASE_URL, ssl: false }
  }

  return {
    host: DB_HOST,
    port: Number(DB_PORT || 5432),
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    ssl: false,
  }
}

const pool = new Pool(getDbConfig())

async function query(text, params) {
  return pool.query(text, params)
}

function splitSqlStatements(sql) {
  // Simple statement splitter for our schema/seed files.
  // Assumes statements are separated by semicolons and don't contain complex procedural SQL.
  return sql
    .split(/;[\r\n]+/g)
    .map((s) => s.trim())
    .filter(Boolean)
}

async function ensureDbInitialized() {
  const shouldInit = String(process.env.DB_AUTO_INIT || 'false').toLowerCase() === 'true'
  if (!shouldInit) return

  // Test DB connectivity
  await pool.query('SELECT 1')

  const schemaPath = path.join(__dirname, '../db/schema.sql')
  const seedPath = path.join(__dirname, '../db/seed_hotels.sql')

  const schemaSql = fs.readFileSync(schemaPath, 'utf8')
  const seedSql = fs.existsSync(seedPath) ? fs.readFileSync(seedPath, 'utf8') : ''

  const schemaStatements = splitSqlStatements(schemaSql)
  const seedStatements = splitSqlStatements(seedSql)

  const client = await pool.connect()
  try {
    await client.query('BEGIN')

    // Create tables
    for (const stmt of schemaStatements) {
      await client.query(stmt)
    }

    // Seed hotels only when empty
    const hotelsCountRes = await client.query('SELECT COUNT(*)::int AS count FROM hotels')
    const hotelsCount = hotelsCountRes.rows[0]?.count ?? 0

    if (hotelsCount === 0 && seedStatements.length > 0) {
      for (const stmt of seedStatements) {
        await client.query(stmt)
      }
    }

    await client.query('COMMIT')
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    client.release()
  }
}

module.exports = {
  pool,
  query,
  ensureDbInitialized,
}

