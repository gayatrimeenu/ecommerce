const { sliderModel } = require("../../models/sliderModel")
const fs = require("fs")

let sliderInsert = async (req, res) => {
    let { sliderName, sliderOrder } = (req.body)
    let obj = {
        sliderName,
        sliderOrder,
        sliderStatus: true
    }

    if (req.file) {
        if (req.file.filename) {
            obj['sliderImage'] = req.file.filename
        }
    }

    try {

        let sliderRes = await sliderModel.insertOne(obj)
        obj = {
            status: 1,
            data: 'slider insert',
            sliderRes
        }

        res.send(obj)
    }

    catch (error) {
        obj = {
            status: 0,
            data: 'slider already insert',
            error
        }
        res.send(obj)
    }
}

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

let changeStatus = async (req, res) => {
    let { ids } = req.body;

    let updateRes = await sliderModel.updateMany(
        { _id: ids },
        [
            {
                $set: {
                    sliderStatus: { $not: "$sliderStatus" }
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

let sliderDelete = async (req, res) => {
    let { ids } = req.body;
    let sliderView = await sliderModel.find({ _id: ids }).select("sliderImage")

    for (let val of sliderView) {
        let PathDelete = "upload/slider/" + val.sliderImage
        fs.unlinkSync(PathDelete)
    }
    let delRes = await sliderModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'slider multi-delete',
        // delRes
    }
    res.send(objs)
}


let sliderUpdate = async (req, res) => {
    let { id } = req.params;
    let { sliderName, sliderOrder } = req.body
    let updateObj = {
        sliderName,
        sliderOrder,
    }

    let updateRes = await sliderModel.updateOne({ _id: id }, { $set: updateObj })
    let objs = {
        status: 1,
        data: 'slider update',
        updateRes
    }
    res.send(objs)
}

let sliderEditData = async (req, res) => {
    let { id } = req.params;
    let data = await sliderModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: 'slider edit data',
        data
    }

    res.send(objs)
}

module.exports = { sliderInsert, sliderView, sliderDelete, changeStatus, sliderUpdate, sliderEditData }