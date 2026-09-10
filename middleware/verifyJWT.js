import jwt from 'jsonwebtoken';
function verifyJWT (req,res,next){
    let authHeader=  req.headers['authorization']
    if(!authHeader){
        return res.sendStatus(401) // unauthorized
    }
    let token= authHeader.split(' ')[1];
    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        (err,decoded)=>{
            if (err) return res.sendStatus(403)//forbidden
            req.user=decoded
            next()
        })}


export default verifyJWT