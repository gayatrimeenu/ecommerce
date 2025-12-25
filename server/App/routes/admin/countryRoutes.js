let express = require("express")
const { countryInsert, countryView, countryDelete } = require("../../controlles/admin/countryController")

let countryRoutes = express.Router()


// http://localhost:8000/admin/country/insert
countryRoutes.post('/insert', countryInsert)
countryRoutes.get('/view', countryView)
countryRoutes.delete('/delete/:id', countryDelete)

module.exports = { countryRoutes }