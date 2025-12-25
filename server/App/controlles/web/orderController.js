const orderModel = require("../../models/orderModel")
const Razorpay = require('razorpay');


var instance = new Razorpay({
    key_id: 'rzp_test_WAft3lA6ly3OBc',
    key_secret: '68E17CNWY8SemCvZ6ylOkuOY',
});
let saveOrder = async (req, res) => {
    let { paymentMethod } = req.body
    let obj = { ...req.body }
    if (paymentMethod == 1) {
        obj['orderStatus'] = " process"
        await orderModel.insertOne(obj)

        let ResObj = {
            status: 1,
            msg: "Order Process Successfully",
            paymentMethod,
            ResObj
        }

        res.send(ResObj)
    }

    else {

        obj['orderStatus'] = " process"
        obj['paymentMethod'] = "1"
        let orderData = await orderModel.insertOne(obj)

        let orderObj = {
            "amount": req.body.orderAmount * 100,
            "currency": "INR",
            "receipt": orderData._id
        }

        let orderRes = await instance.orders.create(orderObj)
        await orderModel.updateOne({ _id: orderData._id }, {
            $set: {
                razorpayOrderId: orderRes.id
            }
        })

        let ResObj = {
            status: 1,
            msg: "Order Process Successfully",
            paymentMethod,
            ResObj,
            orderRes
        }


        res.send(orderRes)
    }


}



module.exports = { saveOrder }