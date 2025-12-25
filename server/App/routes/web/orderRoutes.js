let express = require("express")
const { checkToken } = require("../../middleware/checkToken")
const { saveOrder } = require("../../controlles/web/orderController")

let orderRoutes = express.Router()

orderRoutes.post('/order-save' , checkToken , saveOrder)

module.exports = { orderRoutes }