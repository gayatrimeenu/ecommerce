let express = require("express")
const multer = require('multer')
const { parentcategory, subcategory, getColor, getMaterial, productInsert, subSubCategory, getProduct } = require("../../controlles/admin/productController")
// const upload = multer({ dest: 'uploads/category' })

let storage = multer.diskStorage({

    destination: function (req, file, cb) {
        return cb(null, 'upload/product')
    },

    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({ storage: storage })
let myUplaod = upload.fields(
    [
        {
            name: 'productImage',
            maxCount: 1
        },
        {
            name: 'productBackimage',
            maxCount: 1
        },
        {
            name: 'productGallery',
            maxCount: 10,
        }
    ]
)
let productRoutes = express.Router()
productRoutes.post('/insert', myUplaod, productInsert)
//http://localhost:8000/admin/product/parent-category
productRoutes.get('/parent-category', parentcategory)
productRoutes.get('/sub-sub-category/:parentid', subSubCategory)
productRoutes.get('/sub-category/:parentid', subcategory)
productRoutes.get('/product-color', getColor)
productRoutes.get('/product-material', getMaterial)
productRoutes.get('/view', getProduct)

module.exports = { productRoutes }