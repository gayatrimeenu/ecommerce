const { categoryModel } = require("../../models/categoryModel")
const { subcategoryModel } = require("../../models/subCategoryModel")
const fs = require('fs')
const { subSubcategoryModel } = require("../../models/subsubcategoryModel")

let subSubcategoryInsert = async (req, res) => {
    let { subSubcategoryName, subSubcategoryOrder, parentCategory, subCategory } = req.body //MEN
    if (!subSubcategoryName || !parentCategory || !subCategory ||!subSubcategoryOrder) {
        return res.status(400).send({
            status: 0,
            msg: "Missing required fields: subSubcategoryName, parentCategory, and subCategory are required"
        })
    }

    let obj = {
        subSubcategoryName,
        subSubcategoryOrder,
        parentCategory,
        subCategory,
    }


    if (req.file) {
        if (req.file.filename) {
            obj['subSubcategoryImage'] = req.file.filename
        }
    }

    try {
        // Create uploads directory if it doesn't exist
        const uploadDir = "upload/subsubcategory"
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true })
        }

        let categoryRes = await subSubcategoryModel.create(obj)
        obj = {
            status: 1,
            msg: "Sub Subcategory Saved Successfully",
            categoryRes
        }
        res.send(obj)
    }
    catch (error) {
        // If there's an error and a file was uploaded, delete it
        if (req.file && req.file.filename) {
            const filePath = `upload/subsubcategory/${req.file.filename}`
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath)
            }
        }

        obj = {
            status: 0,
            msg: "Error saving sub subcategory. It might already exist.",
            error: error.message
        }
        res.status(400).send(obj)
    }
}

let parentCategory = async (req, res) => {
    let data = await categoryModel.find().select("categoryName")
    let obj = {
        status: 1,
        data
    }
    res.send(obj)
}

let subCategory = async (req, res) => {
    let { parentid } = req.params; ///68374556e568bbcaa6ba031b
    let data = await subcategoryModel.find({ parentCategory: parentid }).select("subcategoryName")
    let obj = {
        status: 1,
        data
    }
    res.send(obj)
}

module.exports = { parentCategory, subSubcategoryInsert, subCategory }