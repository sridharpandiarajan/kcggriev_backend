const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: false }
    : false
});

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected PG error', err);
  process.exit(1);
});

const query = async (text, params = []) => {
  console.log('📄 SQL:', text);
  console.log('📦 Params:', params);

  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;

  console.log('⏱ Execution time:', duration, 'ms');
  console.log('📊 Rows:', res.rowCount);

  return res;
};

module.exports = {
  query,
  pool
};
