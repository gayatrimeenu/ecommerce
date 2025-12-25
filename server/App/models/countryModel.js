let mongoose = require("mongoose")
let countrySchema = new mongoose.Schema({
    countryName: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 20,
        unique: true
    },
    countryCode: String,
    countryStatus: Boolean
})

// convert schema into model

let countryModel = mongoose.model("country", countrySchema)
module.exports = { countryModel }