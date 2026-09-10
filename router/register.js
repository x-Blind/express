import express from 'express';
import {register,login,addRefreshToken} from '../database/dbcustomers.js'
import bcrypt from 'bcrypt'
let router = express.Router()


router.get(('/'),(req,res,next)=> {

    res.render("register.ejs", {
            name:"",
            password:"",
            email:"",
            error:""
    })
})

router.post('/',async (req,res,next)=> {
    let {name,password,email} = req.body;
    let result = await register(name,password,email)
    if(result){
        res.redirect("/home")
    }
    else{
        res.render("register.ejs",{
            name:name,
            password:"",
            email:email,
            error:"Duplicate Email"
        })
    }
})

export default router;