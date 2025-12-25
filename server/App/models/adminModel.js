let mongoose = require("mongoose")
let adminSchema = new mongoose.Schema({
    adminEmail: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 50,
        unique: true
    },
    adminPassword: String,
   })

// convert schema into model

let adminModel = mongoose.model("admin", adminSchema)
module.exports = { adminModel }