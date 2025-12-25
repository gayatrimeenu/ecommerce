let mongoose = require("mongoose")
let faqSchema = new mongoose.Schema({
    faqName: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 2000,
        unique: true
    },
    faqCode: String,
    faqStatus: Boolean
})

// convert schema into model

let faqModel = mongoose.model("faq", faqSchema)
module.exports = { faqModel }