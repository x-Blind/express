import express from 'express'

let router = express.Router()

router.get(('/') ,(req,res,next)=>{
    res.render("home")
})

export default router;