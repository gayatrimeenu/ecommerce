let express = require("express")
const multer = require('multer')
const { whyChooseInsert, whyChooseView, whyChooseEditData, whyChooseUpdate, changeStatus, whyChooseDelete } = require("../../controlles/admin/whychooseController")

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
let whychooseRoutes = express.Router()


whychooseRoutes.post('/insert', upload.single('categoryImage'), whyChooseInsert)
whychooseRoutes.get('/view', whyChooseView)
whychooseRoutes.get('/edit-data/:id', whyChooseEditData)
whychooseRoutes.put('/update/:id', whyChooseUpdate)
whychooseRoutes.post('/change-status', changeStatus)
// whychooseRoutes.post('/multi-delete', whyMultiDelete)
whychooseRoutes.post('/delete', whyChooseDelete)


module.exports = { whychooseRoutes }