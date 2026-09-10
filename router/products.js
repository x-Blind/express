import express from 'express';
import {getProductById,getAllProducts} from '../database/dbproducts.js';
import get_Image_Url  from '../get_Image_Url.js'
let router = express.Router()


/*=============================== GET ALL PRODUCTS =============================== */
router.get(('/'),async (req,res,next)=> {
    let products = await getAllProducts()
    res.render("products", {products})
})
/*=============================== GET PRODUCT BY ID =============================== */
router.post(('/'), async (req,res,next)=> {
    let id = req.params.id
    let result = await getProductById(id)
    res.render("products", {product})
})





export default router;