import express from 'express';
import {deleteRefreshToken} from '../database/dbcustomers.js';
import jwt from 'jsonwebtoken';

let router = express.Router()


router.get('/', (req,res,next)=> {
    let refreshToken = req.cookies.jwt;
    if(!refreshToken) return res.sendStatus(200) // Already logged out
    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        async (err,decode)=> {
            // Invalid token, just clear the cookie
            if (err){  
                res.clearCookie('jwt', { httpOnly: true })
                return res.sendStatus(200)
            } 
            // correct token, delete it and clear the cookie
            let email = decode.email;
            await deleteRefreshToken(email,refreshToken)
            res.clearCookie('jwt', { httpOnly: true })
            res.redirect("home")
        }
    )
})


export default router;

