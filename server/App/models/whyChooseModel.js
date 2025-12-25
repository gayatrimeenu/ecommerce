let mongoose = require("mongoose")
let whyChooseSchema = new mongoose.Schema({
    whyChooseName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 200,
        unique: true
    },
    whyChooseImage: String,
    whyChooseOrder: Number,
    whyChooseStatus: Boolean
})

// convert schema into model

let whyChooseModel = mongoose.model("whyChoose", whyChooseSchema)
module.exports = { whyChooseModel }