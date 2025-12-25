let express = require("express")
const { colorInsert, colorView, colorDelete, colorMultiDelete, UpdateColor, SingleColorView, changeStatus } = require("../../controlles/admin/colorController")
let colorRoutes = express.Router()


// http://localhost:8000/admin/color/insert
colorRoutes.post('/insert', colorInsert)
colorRoutes.get('/view', colorView)
colorRoutes.get('/view/single/:id', SingleColorView)
colorRoutes.delete('/delete/:id', colorDelete)
colorRoutes.post('/multi-delete', colorMultiDelete)
colorRoutes.put('/update/:id', UpdateColor)
colorRoutes.post('/change-status', changeStatus)



module.exports = { colorRoutes }