const { colorModel } = require("../../models/colorModel")

// insert API
let colorInsert = async (req, res) => {
    let { colorName, colorCode, colorOrder } = req.body
    let objs
    try {
        let insertObj = {
            colorName,
            colorOrder,
            colorStatus: true
        }

        let colorRes = await colorModel.insertOne(insertObj)
        console.log(colorRes)
        objs = {
            status: 1,
            data: 'color insert',
            colorRes
        }
        res.send(objs)
    }

    catch (error) {
        objs = {
            status: 0,
            data: 'color already insert',
            error
        }

        res.send(objs)
    }
}

// view API
let colorView = async (req, res) => {
    let data = await colorModel.find()
    let objs = {
        status: 1,
        data: 'color view',
        data
    }

    res.send(objs)

}


// Delete API
let colorDelete = async (req, res) => {
    let { id } = req.params;
    let delRes = await colorModel.deleteOne({ _id: id })
    let objs = {
        status: 1,
        data: 'color delete',
        delRes
    }

    res.send(objs)
}


// MULTIDELETE COLOR API
let colorMultiDelete = async (req, res) => {
    let { ids } = req.body;
    let delRes = await colorModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'color multi-delete',
        delRes
    }

    res.send(objs)

}


// UPDATE COLOR API
let UpdateColor = async (req, res) => {
    let { id } = req.params;
    let { colorName, colorCode, colorOrder } = req.body
    let UpdateObj = {
        colorName,
        colorCode,
        colorOrder
    }

    let UpadateRes = await colorModel.updateOne({ _id: id }, { $set: UpdateObj })
    objs = {
        status: 1,
        data: 'color update',
        UpadateRes
    }
    res.send(objs)
}

// COLOR STATUS
let changeStatus = async (req, res) => {
    let { ids } = req.body;

    let updateRes = await colorModel.updateMany(
        { _id: ids },
        [
            {
                $set: {
                    colorStatus: { $not: "$colorStatus" }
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


// SINGLE COLOR VIEW API
let SingleColorView = async (req, res) => {
    let { id } = req.params;
    let data = await colorModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: ' single color view',
        data
    }

    res.send(objs)
}



module.exports = { colorInsert, colorView, colorDelete, colorMultiDelete, UpdateColor, SingleColorView, changeStatus }