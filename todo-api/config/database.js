require('dotenv').config();
const sql = require('mssql');

const config = {
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function testConnection() {
    try {
        console.log('🔄 Trying to connect...');
        await sql.connect(config);
        console.log('✅ Connected to SQL Server!');
        sql.close();
    } catch (err) {
        console.error('❌ Connection failed:', err.message);
    }
}

module.exports = { config, testConnection, sql };