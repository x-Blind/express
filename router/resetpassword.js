import express from 'express';


let router = express.Router()

router.get('/', (req,res,next)=> {
    res.render("resetpassword.ejs")
})
router.post('/', (req,res,next)=> {
    let {email}= req.body
    res.render("resetpassword.ejs")
})

export default router;