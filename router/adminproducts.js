import express from 'express';
import {addProduct,deleteProduct,updateProduct,getAllProducts} from '../database/dbproducts.js';
import get_Image_Url from '../get_Image_Url.js';
let router = express.Router()

router.get(('/products'),async (req,res,next) => {
    let products = await getAllProducts()
    res.render("adminproducts",{products})
})

/*=============================== ADD  PRODUCT =============================== */
router.post(('/products'),async (req,res,next)=> {
    let {name,description,price,image,stock,category,weight,weightUnit} = req.body
    let imageUrl = await get_Image_Url(image)
    let numericPrice = parseFloat(price)
    let numericStock = parseInt(stock)
    let numericWeight = parseInt(weight)
    if(isNaN(numericPrice) || numericPrice <0  ){
        res.render("adminproducts",
            {"message":"Please Enter a Valid Price"})
    }
    if(isNaN(numericStock) || numericStock < 0){
        res.render("adminproducts", 
            {"message":"Please Enter a Valid Stock"})
    }
    if(isNaN(numericWeight) || numericWeight < 0){
        res.render("adminproducts",
            {"message":"Please Enter a Valid Weight"})
    }
    await addProduct(name,description,numericPrice,imageUrl,numericStock,category,numericWeight,weightUnit)
    res.status(200).json({success:true})
})
/*=============================== DELETE PRODUCT =============================== */
router.delete(('/products/:id'), async (req,res,next)=> {
    let id = req.params.id;
    await deleteProduct(id)
    res.status(200).json({sucess:true})
})
/*=============================== UPDATE PRODUCT =============================== */
router.put(('/products/updates/:id'), async (req,res,next)=> {
    let id = req.params.id;
    let {updateName:name,updateDescription:description,updatePrice:price,updateImage:image,
        updateStock:stock,updateCategory:category,updateWeight:weight,updateWeightUnit:weightUnit} = req.body; //{"weight":50}
    let imageUrl = await get_Image_Url(image) 
    let updates = []
    updates.push(
        "name",name,
        "description",description,
        "price",price,
        "imageUrl",imageUrl,
        "stock",stock,
        "category",category,
        "weight",weight,
        "weightUnit",weightUnit
    )
    await updateProduct(id,updates)
    res.status(200).json({success:true});
})

export default router;