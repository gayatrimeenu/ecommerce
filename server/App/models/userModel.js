let mongoose = require("mongoose")
let userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
    },
    userEmail: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 50,
        unique: true
    },
    userPassword: String,
    userPhone: {
        type: Number,
        unique: true
    },
    userAddress: String,
    userGender: String

}, {
    timestamps: true // this will add createdAt and updatedAt fields
})

// convert schema into model

let userModel = mongoose.model("user", userSchema)
module.exports = { userModel }