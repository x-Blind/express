import express from 'express'
import jwt from 'jsonwebtoken';

import {login,addRefreshToken,getRefreshToken} from '../database/dbcustomers.js'
let router = express.Router();

/* LOGIN */
router.get(('/'), (req,res,next)=> {
    res.render("login",{
        logged:false,
        email:"",
        error:""
    })
})
router.post(('/'), async (req,res,next)=> {
    let {email,password} = req.body;
    let result = await login(email,password) 
    // now we have the user let's check if he already have refresh token
    // result = [true, {id:1,customerName:babe,password:####, refreshToken:$$$, email:gmail.com}]
    if(result[0]){
        let refreshToken = await getRefreshToken(result[1].email)
        if(refreshToken){
            res.cookie('jwt',refreshToken,{httpOnly:true, maxAge: 30*24*60*60*1000 });
            res.redirect("/home")
        }
        else{
            let accessToken = jwt.sign(
            {email},
            process.env.ACCESS_TOKEN_SECRET,
            {expiresIn: '30s'}
        );
            refreshToken = jwt.sign(
            {email},
            process.env.REFRESH_TOKEN_SECRET,
            {expiresIn: '30d'}
        );
        await addRefreshToken(email,refreshToken)
        res.cookie('jwt',refreshToken,{httpOnly:true, maxAge: 30*24*60*60*1000 });
        res.redirect("/home")
        }
        
    }
    else{
        console.log("❌ Login failed!");  
        res.render("login",{
        logged:false,
        email:email,
        error:result[1].message
        })
    }
})

export default router;