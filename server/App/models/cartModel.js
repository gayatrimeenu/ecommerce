let mongoose = require("mongoose")
let cartSchema = new mongoose.Schema({
    title: {
        type: String
    },
    image: String,
    price: Number,
    qty: Number,
    productId: { type: mongoose.Types.ObjectId, ref: "product" },
    color: { type: mongoose.Types.ObjectId, ref: "color" },//one to one relation
    user: { type: mongoose.Types.ObjectId, ref: "user" }
})

// convert schema into model

let cartModel = mongoose.model("cart", cartSchema)
module.exports = { cartModel }