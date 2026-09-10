import express from 'express';
import jwt from 'jsonwebtoken';

let router = express.Router()

router.get('/', (req,res,next)=> {
    let refreshToken = req.cookies.jwt
        jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        (err,decoded) => {
            if(err) return res.sendStatus(401)
                let accessToken = jwt.sign(
                    {"email":decoded.email},
                    process.env.ACCESS_TOKEN_SECRET,
                    {expiresIn : "30s" }
                )
            res.json({"accessToken":accessToken})
        }
    )
})



export default router;
