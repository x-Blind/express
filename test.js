/*
npm init -y
npm install express mysql2 dotenv jsonwebtoken bcrypt cookie-parser cors multer cloudinary ejs
npm install nodemon -D
"scripts": { "start": "node server.js", "dev": "nodemon server.js" }
await bcrypt.hash(plainPassword, SALT_ROUNDS);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());                              
app.use(express.urlencoded({ extended: true }));      
app.use(cookieParser());                              
app.use(cors({ origin: 'http://localhost:3000', credentials: true })); 
app.use(express.static(path.join(__dirname, 'public'))); 
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const accessToken = jwt.sign( userPayload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '30s' } // Short-lived for security);
res.cookie('jwt', refreshToken, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 7 * 24 * 60 * 60 * 1000 });
const authHeader = req.headers['authorization'];
jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => { if (err) {
if (err.name === 'TokenExpiredError') return res.status(401).json({ message: 'Token expired' });
return res.sendStatus(403); // Forbidden (invalid token)}req.user = decoded; // ATTACH USER TO REQUEST OBJECT !!!!!next();});
=== MYSQL === 
import mysql from 'mysql2/promise';
const pool = mysql.createPool({
host: process.env.DB_HOST || 'localhost',
user: process.env.DB_USER || 'root',
password: process.env.DB_PASSWORD || '',
database: process.env.DB_NAME || 'ecommerce_db',
waitForConnections: true,
connectionLimit: 10,
queueLimit: 0
});
await pool.query('SELECT * FROM customers WHERE email = ?', [email])
pool.query('INSERT INTO customers (name, email, password) VALUES (?, ?, ?)',
await pool.query(` SELECT orders.id, orders.total, orders.status, customers.name 
FROM orders JOIN customers ON orders.customer_id = customers.id  WHERE customers.id = ? `, [userId]);
=== CLOUDINARY ===
cloudinary.config({
cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET
});
*/




let arr = [
  ResultSetHeader {
    fieldCount: 0,
    affectedRows: 1,
    insertId: 0,
    info: 'Rows matched: 1  Changed: 1  Warnings: 0',
    serverStatus: 2,
    warningStatus: 0,
    changedRows: 1
  },
  undefined
]
















































/*
200 OK request succeeded
201 Created something was successfully created
400 BAD REQUEST THE REQUEST DATA IS MALFORMED OR INVALID
401 UNAUTHORIZED YOU HAVEN'T AUTHENTICATED/ MISSING OR INVALID CREDENTIALS
403 FORBIDDEN YOU ARE AUTHENTICATED BUT NOT ALLOWED TO DO THIS 
404 NOT FOUND ROUTE/RESOUCE DOESN'T EXITST
409 CONFLICT REQUEST CONFLI
*/