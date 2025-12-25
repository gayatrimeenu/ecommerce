let mongoose = require("mongoose")
let materialSchema = new mongoose.Schema({
    materialName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20,
        unique: true
    },
    materialOrder: Number,
    materialStatus: Boolean
})

// convert schema into model

let materialModel = mongoose.model("material", materialSchema)
module.exports = { materialModel }