import mysql from 'mysql2';
import bcrypt from 'bcrypt';
let pool =  mysql.createPool(
    {
        host: '127.0.0.1',
        user : 'root',
        database: 'store',
        password: process.env.DBPASSWORD
    }
).promise()

export default pool;