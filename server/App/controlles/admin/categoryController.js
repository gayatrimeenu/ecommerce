const { categoryModel } = require("../../models/categoryModel")
const fs = require("fs")

let categoryInsert = async (req, res) => {
    let { categoryName, categoryOrder } = (req.body)
    let obj = {
        categoryName,
        categoryOrder,
        categoryStatus: true
    }

    if (req.file) {
        if (req.file.filename) {
            obj['categoryImage'] = req.file.filename
        }
    }

    try {

        let categoryRes = await categoryModel.insertOne(obj)
        obj = {
            status: 1,
            data: 'category insert',
            categoryRes
        }

        res.send(obj)
    }

    catch (error) {
        obj = {
            status: 0,
            data: 'category already insert',
            error
        }
        res.send(obj)
    }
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

let changeStatus = async (req, res) => {
    let { ids } = req.body;

    let updateRes = await categoryModel.updateMany(
        { _id: ids },
        [
            {
                $set: {
                    categoryStatus: { $not: "$categoryStatus" }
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

let categoryDelete = async (req, res) => {
    let { ids } = req.body;
    let categoryView = await categoryModel.find({ _id: ids }).select("categoryImage")

    for (let val of categoryView) {
        let PathDelete = "upload/category/" + val.categoryImage
        fs.unlinkSync(PathDelete)
    }
    let delRes = await categoryModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'category multi-delete',
        // delRes
    }
    res.send(objs)
}


let categoryUpdate = async (req, res) => {
    let { id } = req.params;
    let { categoryName, categoryOrder } = req.body
    let updateObj = {
        categoryName,
        categoryOrder,
    }

    let updateRes = await categoryModel.updateOne({ _id: id }, { $set: updateObj })
    let objs = {
        status: 1,
        data: 'category update',
        updateRes
    }
    res.send(objs)
}

let categoryEditData = async (req, res) => {
    let { id } = req.params;
    let data = await categoryModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: 'category edit data',
        data
    }

    res.send(objs)
}

module.exports = { categoryInsert, categoryView, categoryDelete, changeStatus, categoryUpdate, categoryEditData }