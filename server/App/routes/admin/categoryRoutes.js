let express = require("express")
const multer = require('multer')
// const upload = multer({ dest: 'uploads/category' })

let storage = multer.diskStorage({

    destination: function (req, file, cb) {
        return cb(null, 'upload/category')
    },

    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({ storage: storage })
const { categoryInsert, categoryView, categoryUpdate, changeStatus, categoryEditData, categoryDelete } = require("../../controlles/admin/categoryController")
let categoryRoutes = express.Router()


categoryRoutes.post('/insert', upload.single('categoryImage'), categoryInsert)
categoryRoutes.get('/view', categoryView)
categoryRoutes.get('/edit-data/:id', categoryEditData)
categoryRoutes.put('/update/:id', categoryUpdate)
categoryRoutes.post('/change-status', changeStatus)
// categoryRoutes.post('/multi-delete', categoryMultiDelete)
categoryRoutes.post('/delete', categoryDelete)


module.exports = { categoryRoutes }