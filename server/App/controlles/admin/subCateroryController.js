const { categoryModel } = require("../../models/categoryModel")
const fs = require("fs")
const { subcategoryModel } = require("../../models/subCategoryModel")

let subcategoryInsert = async (req, res) => {
    let { subcategoryName, subcategoryOrder, parentCategory } = req.body
    let obj = {
        subcategoryName,
        parentCategory,
        subcategoryOrder,
        subcategoryStatus: true
    }
    console.log(obj)
    if (req.file) {
        if (req.file.filename) {
            obj['subcategoryImage'] = req.file.filename
        }
    }
    let resOBj
    try {

        let subcategoryRes = await subcategoryModel.insertOne(obj)
        resOBj = {
            status: 1,
            data: 'category insert',
            subcategoryRes
        }

        res.send(resOBj)
    }

    catch (error) {
        resOBj = {
            status: 0,
            data: 'category already insert',
            error
        }
        res.send(resOBj)
    }
}

let subcategoryView = async (req, res) => {
    let data = await subcategoryModel.find().populate('parentCategory', 'categoryName')
    let objs = {
        status: 1,
        staticPath: process.env.CATEGORYSTATICPATH,
        msg: 'sub category view',
        data
    }

    res.send(objs)

}


let parentcategory = async (req, res) => {
    let data = await categoryModel.find({ categoryStatus: true }).select("categoryName")
    let obj = {
        status: 1,
        data
    }

    res.send(obj)

}

let changeStatus = async (req, res) => {
    let { ids } = req.body;

    let updateRes = await subcategoryModel.updateMany(
        { _id: ids },
        [
            {
                $set: {
                    subcategoryStatus: { $not: "$subcategoryStatus" }
                }
            }
        ]
    )

    let obj = {
        status: 1,
        mgs: "Status Change",
        updateRes

    }
    res.send(obj)
}

let subcategoryDelete = async (req, res) => {
    let { ids } = req.body;
    let subcategoryDeleteData = await subcategoryModel.find({ _id: ids }).select("subcategoryImage")

    for (let val of subcategoryDeleteData) {
        let PathDelete = "upload/subcategory/" + val.subcategoryImage
        fs.unlinkSync(PathDelete)
    }
    let delRes = await subcategoryModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'subcategory multi-delete'
    }
    res.send(objs)
}


let subcategoryUpdate = async (req, res) => {
    let { id } = req.params;
    let { subcategoryName, subcategoryOrder } = req.body
    let updateObj = {
        subcategoryName,
        subcategoryOrder,
    }

    let updateRes = await subcategoryModel.updateOne({ _id: id }, { $set: updateObj })
    let objs = {
        status: 1,
        data: 'subcategory update',
        updateRes
    }
    res.send(objs)
}

let subcategoryEditData = async (req, res) => {
    let { id } = req.params;
    let data = await subcategoryModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: 'subcategory edit data',
        data
    }

    res.send(objs)
}

module.exports =
    { subcategoryInsert, subcategoryView, parentcategory, changeStatus, subcategoryDelete, subcategoryUpdate, subcategoryEditData }