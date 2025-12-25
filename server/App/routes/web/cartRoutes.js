let express = require("express")
const { checkToken } = require("../../middleware/checkToken")
const { addToCart, viewCart, deleteCart } = require("../../controlles/web/cartController")
let cartRoutes = express.Router()

cartRoutes.post('/add-to-cart', checkToken, addToCart)
cartRoutes.post('/view-cart', checkToken, viewCart)
cartRoutes.delete('/delete-cart/:cartid', deleteCart)

module.exports = { cartRoutes }