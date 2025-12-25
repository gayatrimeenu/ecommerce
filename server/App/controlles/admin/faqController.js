const { faqModel } = require("../../models/faqModel")

let faqInsert = async (req, res) => {
    let { faqName, faqOrder, faqStatus } = req.body
    let objs
    try {
        let insertfaq = {
            faqName,
            faqOrder,
            faqStatus
        }

        let faqRes = await faqModel.insertOne(insertfaq)
        objs = {
            status: 1,
            data: 'faq insert',
            faqRes
        }
        res.send(objs)
    }

    catch (error) {
        objs = {
            status: 0,
            data: 'faq already insert',
            error
        }
        res.send(objs)

    }

}


let faqView = async (req, res) => {
    let data = await faqModel.find()
    let objs = {
        status: 1,
        data: 'faq view',
        data
    }

    res.send(objs)
}

let faqDelete = async (req, res) => {
    let { id } = req.params;
    let deleteRes = await faqModel.deleteOne({ _id: id })
    let objs = {
        status: 1,
        data: 'faq delete',
        deleteRes
    }

    res.send(objs)
}

// MULTIDELETE faq API
let faqMultiDelete = async (req, res) => {
    let { ids } = req.body;
    let delRes = await faqModel.deleteMany({ _id: ids })
    let objs = {
        status: 1,
        data: 'faq multi-delete',
        delRes
    }

    res.send(objs)

}


// UPDATE faq API
let Updatefaq = async (req, res) => {
    let { id } = req.params;
    let { faqName, faqCode, faqStatus, faqOrder } = req.body
    let UpdateObj = {
        faqName,
        faqStatus,
        faqOrder
    }

    let UpadateRes = await faqModel.updateOne({ _id: id }, { $set: UpdateObj })
    objs = {
        status: 1,
        data: 'faq update',
        UpadateRes
    }
    res.send(objs)
}


// SINGLE faq VIEW API
let SinglefaqView = async (req, res) => {
    let { id } = req.params;
    let data = await faqModel.findOne({ _id: id })
    let objs = {
        status: 1,
        data: 'single faq view',
        data
    }

    res.send(objs)
}



module.exports = { faqInsert, faqView, faqDelete, faqMultiDelete, Updatefaq, SinglefaqView }