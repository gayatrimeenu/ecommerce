let express = require("express")
const { materialInsert, materialView, materialMultiDelete, changeStatus, SingleMaterialView, UpdateMaterial } = require("../../controlles/admin/materialController")
let materialRoutes = express.Router()


// http://localhost:8000/admin/material/insert
materialRoutes.post('/insert', materialInsert)
materialRoutes.get('/view', materialView)
materialRoutes.post('/multi-delete', materialMultiDelete)
materialRoutes.post('/change-status', changeStatus)
materialRoutes.get('/edit-data/:id', SingleMaterialView)
materialRoutes.put('/update/:id', UpdateMaterial)
module.exports = { materialRoutes }