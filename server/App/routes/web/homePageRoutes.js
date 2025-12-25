let express = require("express")
const { sliderView, categoryView, homeProduct, trendingProducts, bestSellingProducts } = require("../../controlles/web/homePageController")
let homePageRoutes = express.Router()

homePageRoutes.get('/slider', sliderView)
homePageRoutes.get('/category', categoryView)
homePageRoutes.get('/home-product', homeProduct)
homePageRoutes.get('/best-selling', bestSellingProducts)

module.exports = { homePageRoutes }