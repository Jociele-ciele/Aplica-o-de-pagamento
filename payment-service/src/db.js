const { Pool } = require('pg');
const DATABASE_URL = process.env.DATABASE_URL || 'postgres://pguser:pgpassword@localhost:5432/payments_db';

const pool = new Pool({ connectionString: DATABASE_URL });

module.exports = pool;
