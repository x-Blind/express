import cloudinary from 'cloudinary'
import path from 'path'
import fs from 'fs'
import url from 'url'

cloudinary.v2.config(
    {
        cloud_name: process.env.CLOUDINARY_NAME,
        api_key:process.env.CLOUDINARY_API_KEY,
        api_secret:process.env.CLOUDINARY_API_SECRET
    }
)
let __dirname = path.dirname(url.fileURLToPath(import.meta.url))
let __filename = url.fileURLToPath(import.meta.url)
let images = path.join(__dirname,'public','images') // GETTING THE IMAGES PATH


async function get_Image_Url(file){
    try {//USING THE IMAGES FOLDER PATH + THE FILE NAME TO UPLOAD IT 
        let result = await cloudinary.v2.uploader.upload(path.join(images,file),
        {   //THE OPTIONS FOLDERNAME AND THE PUBLIC_ID WILL BE FILE NAME WITHOUT THE EXTENSION 
            folder:'customer',
            public_id:path.parse(file).name.toUpperCase(),
        })//RETURN THE URL
        return result['secure_url'] 
    } catch (error) {
        console.log(error)
    }
}
export default get_Image_Url;

//let files  =  fs.readdirSync(images) //get all file name ['patrick.png', 'sheldon.png', 'spong.png']
