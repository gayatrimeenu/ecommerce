let mongoose = require("mongoose")
let companySchema = new mongoose.Schema({
    companyEmail: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 50,
        // unique: true
    },
    companyName: String,
    companyURL: String,
    companyAddress: String

})

// convert schema into model

let companyModel = mongoose.model("company", companySchema)
module.exports = { companyModel }