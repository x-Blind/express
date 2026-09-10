

function err (err,req,res,next) {
    res.status(500).send(err)
}

export default err;
