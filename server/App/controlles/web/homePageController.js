const { categoryModel } = require("../../models/categoryModel")
const { productModel } = require("../../models/productModel")
const { sliderModel } = require("../../models/sliderModel")


let sliderView = async (req, res) => {
    let data = await sliderModel.find()
    let objs = {
        status: 1,
        staticPath: process.env.SLIDERSTATICPATH,
        msg: 'slider view',
        data
    }

    res.send(objs)

}

let categoryView = async (req, res) => {
    let data = await categoryModel.find()
    let objs = {
        status: 1,
        staticPath: process.env.CATEGORYSTATICPATH,
        msg: 'category view',
        data
    }

    res.send(objs)

}


let homeProduct = async (req, res) => {
    let productType = req.query.productType ?? 1
    let data = await productModel.find({ productType: productType })
        .populate("parentCategory", "categoryName")
        .populate("subCategory", "subcategoryName")
        .populate("subSubcategory", "subSubcategoryName")
        .populate("productMaterail", "materialName")
        .populate("productColor", "colorName")

    let objs = {
        status: 1,
        staticPath: process.env.PRODUCTSTATICPATH,
        msg: 'home products fetched successfully',
        data,
    }

    res.send(objs)
}

let bestSellingProducts = async (req, res) => {
    let productBestSelling = req.query.productBestSelling ?? true;
    let data = await productModel.find({ productBestSelling: productBestSelling })
        .populate("parentCategory", "categoryName")
        .populate("subCategory", "subcategoryName")
        .populate("subSubcategory", "subSubcategoryName")
        .populate("productMaterail", "materialName")
        .populate("productColor", "colorName")

    let objs = {
        status: 1,
        staticPath: process.env.PRODUCTSTATICPATH,
        msg: 'Best Selling products fetched successfully',
        data,
    }

    res.send(objs)
}



module.exports = { sliderView, categoryView, homeProduct, bestSellingProducts }