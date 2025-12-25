const { whyChooseModel } = require("../../models/whyChooseModel")
const fs = require("fs")

let whyChooseInsert = async (req, res) => {
    let { whyChooseName, whyChooseOrder } = (req.body)
    let obj = {
        whyChooseName,
        whyChooseOrder,
        whyChooseStatus: true
    }

    if (req.file) {
        if (req.file.filename) {
            obj['whyChooseImage'] = req.file.filename
        }
    }

    try {

        let whyRes = await whyChooseModel.insertOne(obj)
        obj = {
            status: 1,
            data: 'why insert',
            whyRes
        }

        res.send(obj)
    }

    catch (error) {
        obj = {
            status: 0,
            data: 'why already insert',
            error
        }
        res.send(obj)
    }
}

let whyChooseView = async (req, res) => {
    let data = await whyChooseModel.find()
    let objs = {
        status: 1,
        staticPath: process.env.CATEGORYSTATICPATH,
        msg: 'why view',
        data
    }

    res.send(objs)

}

let changeStatus = async (req, res) => {
    let { ids } = req.body;

    let updateRes = await whyChooseModel.updateMany(
        { _id: ids },
        [
            {
                $set: {
                    whyStatus: { $not: "$whyStatus" }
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

let whyChooseDelete = async (req, res) => {
    let { ids } = req.body;
    let whyView = await whyChooseModel.find({ _id: ids }).select("whyChooseImage")

    for (let val of whyView) {
        let PathDelete = "upload/category/" + val.whyChooseImage
        fs.unlinkSync(PathDelete)
    }
    let delRes = await whyChooseModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'why multi-delete',
        // delRes
    }
    res.send(objs)
}


let whyChooseUpdate = async (req, res) => {
    let { id } = req.params;
    let { whyChooseName, whyChooseOrder } = req.body
    let updateObj = {
        whyChooseName,
        whyChooseOrder,
    }

    let updateRes = await whyChooseModel.updateOne({ _id: id }, { $set: updateObj })
    let objs = {
        status: 1,
        data: 'why update',
        updateRes
    }
    res.send(objs)
}

let whyChooseEditData = async (req, res) => {
    let { id } = req.params;
    let data = await whyChooseModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: 'why edit data',
        data
    }

    res.send(objs)
}

module.exports = { whyChooseEditData, whyChooseUpdate, whyChooseDelete, changeStatus, whyChooseView, whyChooseInsert }