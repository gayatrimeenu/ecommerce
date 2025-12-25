const { transporter } = require("../../config/mailConfig");
const { adminModel } = require("../../models/adminModel");
const { companyModel } = require("../../models/companyModel"); // create this model
let myOTP = new Map() //otp store in backend

let adminLogin = async (req, res) => {
    console.log(req.body)

    let checkAdmin = await adminModel.findOne(req.body)

    let resObj;
    if (checkAdmin) {
        resObj = {
            status: 1,
            msg: "Login Success",
            adminID: checkAdmin._id
        }
    }
    else {
        resObj = {
            status: 0,
            msg: " invalid Username or Password "
        }
    }
    res.send(resObj)
}

let forgotSendOTP = async (req, res) => {
    let { email } = req.body
    console.log(email)

    let admin = adminModel.findOne({ adminEmail: email })

    let otp = Math.floor(Math.random() * 99999999).toString().slice(0, 6)
    myOTP.set('MYOTP', otp)

    if (admin) {
        const info = await transporter.sendMail({
            from: '"Ecom Forgot Password OTP" <gayatri8244@gmail.com>',
            to: email,
            subject: "OTP Mail | Forgot Password",
            text: "OTP Mail", // plain‑text body
            html: `<b>OTP ${otp}</b>`, // HTML body
        });

        res.send({ status: 1, msg: 'OTP send' })
    }
    else {
        res.send({ status: 0, msg: 'Invalid email Id' })
    }
    // res.send('hello')
}

let verifyOTP = (req, res) => {
    let { otp } = req.body;
    let backendOTP = myOTP.get('MTOTP')

    if (backendOTP == otp) {
        res.send({ status: 1, msg: "OTP verified successfully. you can reset your password" })
    }
    else {
        res.send({ status: 0, msg: "Invalid OTP" })
    }

}


let resetPassword = async (req, res) => {
    let { email, newPassword } = req.body;

    let updateRes = await adminModel.updateOne({ adminEmail: email }, {
        $set: {
            adminPassword: newPassword
        }
    })
    res.send({ status: 1, msg: "Password reset successfully" })
}

let changePassword = async (req, res) => {
    let { currentPassword, newPassword, adminID } = req.body;
    let admin = await adminModel.findOne({ adminPassword: currentPassword, _id: adminID })
    if (admin) {

        if (currentPassword != newPassword) {
            let updateRes = await adminModel.updateOne({ _id: adminID }, {
                $set: {
                    adminPassword: newPassword
                }
            })
            res.send({ status: 1, msg: "Password change successfully." })
        }
        else {
            res.send({ status: 0, msg: "Old Password or New  password Change." })
        }

    }
    else {
        res.send({ status: 0, msg: "Invalid Old Password" })
    }
}


let insertCompanyProfile = async (req, res) => {
    try {
        const { name, email, phone, address, URL } = req.body;
        const company = new companyModel({ name, email, phone, address, URL });
        await company.save();
        res.send({ status: 1, msg: "Company profile inserted successfully", company });
    } catch (error) {
        res.send({ status: 0, msg: "Error inserting company profile", error });
    }
};

let getCompanyProfile = async (req, res) => {
    try {
        const company = await companyModel.findOne(); // adjust query as needed
        if (company) {
            res.send({ status: 1, company });
        } else {
            res.send({ status: 0, msg: "No company profile found" });
        }
    } catch (error) {
        res.send({ status: 0, msg: "Error fetching company profile", error });
    }
};



module.exports = { adminLogin, forgotSendOTP, verifyOTP, resetPassword, changePassword, insertCompanyProfile, getCompanyProfile }