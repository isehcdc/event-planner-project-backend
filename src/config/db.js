const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();


const requiredEnvVars = ['DB_HOST', 'DB_USER', 'DB_NAME'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.error('❌ Missing required environment variables:', missingVars.join(', '));
  console.error('Please create a .env file with the required database configuration.');
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'event_planner',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully!');
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`   Database: ${process.env.DB_NAME || 'event_planner'}`);
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection failed:');
    console.error('   Error:', err.message);
    console.error('\n📝 Troubleshooting:');
    console.error('   1. Make sure MySQL is running');
    console.error('   2. Check your .env file has correct credentials');
    console.error('   3. Verify the database exists (run migrations/init.sql)');
    console.error('   4. Check MySQL user permissions');
  });

module.exports = pool;
