let express = require("express")
const { colorRoutes } = require("./colorRoutes")
const { materialRoutes } = require("./materialRoutes")
const { faqRoutes } = require("./faqRoutes")
const { countryRoutes } = require("./countryRoutes")
const { categoryRoutes } = require("./categoryRoutes")

const { adminauthRoutes } = require("./adminauthRoutes")
const { whychooseRoutes } = require("./whychooseRoutes")
// const { insertCompanyProfile, getCompanyProfile } = require("../../controlles/admin/adminauthController")
const { productRoutes } = require("./productRoutes")
const { subSubcategoryRoutes } = require("./subSubCategoryRoutes")
const { sliderRoutes } = require("./sliderRoutes")
const { subcategoryRoutes } = require("./subCategoryRoutes")

let adminRoutes = express.Router()

//http://localhost:8000/admin/
adminRoutes.use("/auth", adminauthRoutes)
adminRoutes.use("/color", colorRoutes)//http://localhost:8000/admin/color/
adminRoutes.use("/material", materialRoutes)//http://localhost:8000/admin/material/
adminRoutes.use("/faq", faqRoutes)
adminRoutes.use("/country", countryRoutes)
adminRoutes.use("/category", categoryRoutes)//http://localhost:8000/admin/category/
adminRoutes.use("/subcategory", subcategoryRoutes)//http://localhost:8000/admin/subcategory/parentcategory
adminRoutes.use("/subsubcategory", subSubcategoryRoutes) //http://localhost:8000/admin/subsubcategory/
adminRoutes.use("/product", productRoutes)//http://localhost:8000/admin/product/
adminRoutes.use("/slider", sliderRoutes)


module.exports = { adminRoutes }