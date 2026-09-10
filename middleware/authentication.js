import jwt from 'jsonwebtoken';
import { ref } from 'process';
import {getRefreshToken} from '../database/dbcustomers.js'
function authentication(req,res,next){
    let refreshToken = req.cookies.jwt;
    //not logged in
    if(!refreshToken){
        res.locals.loggedin= false;
        return next()
    }
    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        async (err,decoded)=>{
            if(err){
                res.clearCookie('jwt',{httpOnly:true})
                return next()
            }
            let userRefreshToken=  await getRefreshToken(decoded.email)
            //console.log("refresh token", refreshToken)
            //console.log("userRefreshToken",userRefreshToken['refreshToken'])
            if(refreshToken === userRefreshToken){
                res.locals.user = decoded;
                res.locals.loggedin = true;
                //console.log("will do next")
                return next()
            }
            else{
                refreshToken= userRefreshToken;
                res.locals.user = decoded;
                res.locals.loggedin = true;
                //console.log("will do next2")
                return next()
            }
        }
    )


    
}

export default authentication;