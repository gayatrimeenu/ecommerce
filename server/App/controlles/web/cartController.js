const { cartModel } = require("../../models/cartModel")

let addToCart = async (req, res) => {
    console.log("Request body:", req.body);

    let { color, image, price, qty, userId, id, title } = req.body
    let checkProductInCart = await cartModel.findOne({ productId: id, color, user: userId })
    if (checkProductInCart) {
        let resObj;

        resObj = {
            status: 0,
            msg: "Item already in cart"
        }
        res.send(resObj)
        return;
    }

    else {
        let obj = {
            title,
            color,
            user: userId, // Use userId as user field
            image,
            price,
            qty,
            productId: id
        }

        let cartData = await cartModel.create(obj)
        resObj = {
            status: 1,
            msg: "Item add in cart",
            cartData
        }

        res.send(resObj)

    }

}

let viewCart = async (req, res) => {
    let { userId } = req.body
    let cartData = await cartModel.find({ user: userId }).populate("color", "colorName")
    let obj = {
        status: 1,
        staticPath: process.env.PRODUCTSTATICPATH,
        cartData
    }

    res.send(obj)
}

let deleteCart = async (req, res) => {
    let cartid = req.params.cartid
    let cartData = await cartModel.deleteMany({ _id: cartid })
    let obj = {
        status: 1,
        msg: "Delete cart successfully",
        cartData
    }

    res.send(obj)
}


module.exports = { addToCart, viewCart, deleteCart }