let express = require("express")
const multer = require('multer')
const { subcategoryUpdate, subcategoryInsert, subcategoryView, subcategoryEditData, changeStatus, subcategoryDelete } = require("../../controlles/admin/subCateroryController")
const { parentcategory } = require("../../controlles/admin/productController")
// const upload = multer({ dest: 'uploads/category' })

let storage = multer.diskStorage({

    destination: function (req, file, cb) {
        return cb(null, 'upload/subcategory')
    },

    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({ storage: storage })
let subcategoryRoutes = express.Router()


subcategoryRoutes.post('/insert', upload.single('subcategoryImage'), subcategoryInsert)
subcategoryRoutes.get('/view', subcategoryView)
subcategoryRoutes.get('/parentcategory', parentcategory)
subcategoryRoutes.get('/edit-data/:id', subcategoryEditData)
subcategoryRoutes.put('/update/:id', subcategoryUpdate)
subcategoryRoutes.post('/change-status', changeStatus)
subcategoryRoutes.post('/delete', subcategoryDelete)


module.exports = { subcategoryRoutes }