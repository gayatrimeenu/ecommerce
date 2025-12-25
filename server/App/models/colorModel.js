let mongoose = require("mongoose")
let colorSchema = new mongoose.Schema({
    colorName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20,
        unique: true
    },
    colorCode: Number,
    colorOrder: Number,
    colorStatus: Boolean
})

// convert schema into model

let colorModel = mongoose.model("color", colorSchema)
module.exports = { colorModel }