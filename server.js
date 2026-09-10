import express from 'express';
import path from 'path';
import url from 'url';
import cookieParser from 'cookie-parser';
import loggerMiddleware from './middleware/logger.js';
import verifyJWT from './middleware/verifyJWT.js';
import homeRouter from './router/home.js';
import loginRouter from './router/login.js';
import logoutRouter from './router/logout.js';
import registerRouter from './router/register.js';
import resetpasswordRouter from './router/resetpassword.js';
import products from './router/products.js';
import refreshRouter from './router/refresh.js';
import adminProductsRouter from './router/adminproducts.js'
import err from './middleware/error.js';
import authentication from './middleware/authentication.js'

let port = process.env.PORT
let server = express()
let __dirname = path.dirname(url.fileURLToPath(import.meta.url)) 
server.use(express.static(path.join(__dirname,'public'),{extensions:['html']}))
server.set('views', path.join(__dirname,'views')) // Express automatically looks for a folder named views in your current working directory (where you ran node server.js from).
server.set('view engine','ejs') // Express has no default view engine. If you omit this line, Express doesn't know what .ejs means by default > res.render('home.ejs') 
server.use(cookieParser())
server.use(express.urlencoded({'extended':true}))
server.use(express.json())
server.use(loggerMiddleware)

server.use(authentication)
/* HOME */
server.use(('/home'),homeRouter)
/* LOGIN */
server.use(('/login'),loginRouter)
/* REFRESH */
server.use('/refresh',refreshRouter)
/* LOGOUT */
server.use('/logout',logoutRouter)
/* REGISTER */
server.use(('/register'),registerRouter)
/* RESET PASSWORD */
server.use(('/resetpassword'),resetpasswordRouter)
/* PRODUCTS */
server.use('/products',products)
/* ADMIN */
server.use('/admin',adminProductsRouter)

/* GLOBAL ERROR HANDLER   */
server.use(err)

server.listen(port, ()=> {
    console.log(`the server running on port ${port}`)
})