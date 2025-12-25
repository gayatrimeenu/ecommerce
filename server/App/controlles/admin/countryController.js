const { countryModel } = require("../../models/countryModel")


let countryInsert = async (req, res) => {
    let { countryName, countryCode, countryStatus } = req.body
    let objs
    try {
        let insertcountry = {
            countryName,
            countryCode,
            countryStatus
        }

        let countryRes = await countryModel.insertOne(insertcountry)
        objs = {
            status: 1,
            data: 'country insert',
            countryRes
        }

        res.send(objs)
    }

    catch (error) {
        objs = {
            status: 0,
            error
        }

        res.send(objs)
    }

}


let countryView = async (req, res) => {
    let data = await countryModel.find()
    let objs = {
        status: 1,
        data: 'country view',
        data
    }

    res.send(objs)
}

let countryDelete = async (req, res) => {
    let { id } = req.params;
    let deleteRes = await countryModel.deleteOne({ _id: id })
    let objs = {
        status: 1,
        data: 'country delete',
        deleteRes
    }



    res.send(objs)
}

module.exports = { countryInsert, countryView, countryDelete }