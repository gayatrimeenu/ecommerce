let express = require("express")
const multer = require('multer')
// const upload = multer({ dest: 'uploads/slider' })

let storage = multer.diskStorage({

    destination: function (req, file, cb) {
        return cb(null, 'upload/slider')
    },

    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({ storage: storage })
const { sliderInsert, sliderView, sliderUpdate, changeStatus, sliderEditData, sliderDelete } = require("../../controlles/admin/sliderController")
let sliderRoutes = express.Router()


sliderRoutes.post('/insert', upload.single('sliderImage'), sliderInsert)
sliderRoutes.get('/view', sliderView)
sliderRoutes.get('/edit-data/:id', sliderEditData)
sliderRoutes.put('/update/:id', sliderUpdate)
sliderRoutes.post('/change-status', changeStatus)
// sliderRoutes.post('/multi-delete', sliderMultiDelete)
sliderRoutes.post('/delete', sliderDelete)


module.exports = { sliderRoutes }