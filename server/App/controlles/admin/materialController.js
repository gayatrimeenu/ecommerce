const { materialModel } = require("../../models/materialModel")


let materialInsert = async (req, res) => {
    let { materialName, materialOrder } = req.body
    let objs
    try {
        let insertMaterial = {
            materialName,
            materialOrder,
            materialStatus: true
        }

        let MaterialRes = await materialModel.insertOne(insertMaterial)
        objs = {
            status: 1,
            data: 'material insert',
            MaterialRes
        }

        res.send(objs)
    }

    catch (error) {
        objs = {
            status: 0,
            data: 'material already insert',
            error
        }
        res.send(objs)
    }

}



let materialView = async (req, res) => {

    let searchObj = {
    }


    let { currentPage, limit } = req.query

    if (req.query.materialName != "") {
        // searchObj["materialName"] = { $regex: req.body.materialName, $options: "i" }
        searchObj['materialName'] = new RegExp(req.query.materialName, "i")
    }

    let finalSkip = (currentPage - 1) * limit

    let data = await materialModel.find(searchObj).skip(finalSkip).limit(limit);

    let AllNumberRec = await materialModel.find(searchObj);
    let objs = {
        status: 1,
        AllNumberRec: AllNumberRec.lenght,
        pages: Math.ceil(AllNumberRec.length / limit),
        data: 'material view',
        data
    }

    res.send(objs)
}

// let materialDelete = async (req, res) => {
//     let { id } = req.params;
//     let deleteRes = await materialModel.deleteOne({ _id: id })
//     let objs = {
//         status: 1,
//         data: 'material delete',
//         deleteRes
//     }

//     res.send(objs)
// }

let materialMultiDelete = async (req, res) => {
    let { ids } = req.body;
    let delRes = await materialModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'material multi-delete',
        delRes
    }

    res.send(objs)

}


let changeStatus = async (req, res) => {
    let { ids } = req.body;
    let updateRes = await materialModel.updateMany(
        { _id: ids },
        [
            {
                $set: {
                    materialStatus: { $not: "$materialStatus" }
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



let UpdateMaterial = async (req, res) => {
    let { id } = req.params;
    let { MaterialName, MaterialOrder } = req.body
    let updateObj = {
        MaterialName,
        MaterialOrder,
    }

    let updateRes = await materialModel.updateOne({ _id: id }, { $set: updateObj })
    let objs = {
        status: 1,
        data: 'Material update',

    }
    console.log(updateRes)
    res.send(objs)

}



let SingleMaterialView = async (req, res) => {
    let { id } = req.params;
    let data = await materialModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: 'single material view',
        data
    }

    res.send(objs)
}



module.exports = { materialInsert, materialView, materialMultiDelete, UpdateMaterial, SingleMaterialView, changeStatus }