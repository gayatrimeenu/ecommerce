let express = require("express")
const { faqInsert, faqView, faqDelete } = require("../../controlles/admin/faqController")

let faqRoutes = express.Router()


// http://localhost:8000/admin/faq/insert
faqRoutes.post('/insert', faqInsert)
faqRoutes.get('/view', faqView)
faqRoutes.delete('/delete/:id', faqDelete)

module.exports = { faqRoutes }