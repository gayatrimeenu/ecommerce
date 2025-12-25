const { transporter } = require("../../config/mailConfig");
const bcrypt = require('bcrypt');
let jwt = require('jsonwebtoken');
const { userModel } = require("../../models/userModel");
const saltRounds = 10;
let myOTP = new Map()

// REGISTER API
let register = async (req, res) => {
    let { name, email, password, phone } = req.body;
    let hashPassword = bcrypt.hashSync(password, saltRounds)
    console.log(hashPassword);  // Hash the password to store securely

    let userRes;
    try {
        let insertObj = {
            userName: name,
            userEmail: email,
            userPassword: hashPassword,
            userPhone: phone
        }

        let user = await userModel.insertOne(insertObj);
        userRes = {
            status: 1,
            msg: "User registered successfully",
            user
        }


    } catch (error) {
        userRes = {
            status: 0,
            msg: "User already registered",
        }
    }
    res.send(userRes)
}

// LOGIN USE ENCRYPTED PASSWORD API
let login = async (req, res) => {
    try {
        let { email, password } = req.body;

        let myRes;

        let checkEmail = await userModel.findOne({ userEmail: email })
        if (checkEmail) {
            // Compare password with stored hashed password
            if (bcrypt.compareSync(password, checkEmail.userPassword)) {
                let user = {
                    userName: checkEmail.userName,
                    id: checkEmail._id
                }
                let token = jwt.sign(user, process.env.TOKENKEY);
                myRes = {
                    status: 1,
                    msg: "Login Successfully",
                    user,
                    token
                }
            }
            else {
                myRes = {
                    status: 0,
                    msg: "Invalid Password"
                }
            }
        }
        else {
            myRes = {
                status: 0,
                msg: "Invalid Email Id"
            }
        }
        return res.send(myRes) // Added return
    } catch (error) {
        console.error('Error in login:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

// FORGOT PASSWORD API
let forgotSendOTP = async (req, res) => {
    try {
        let { email } = req.body
        console.log(email)

        let user = await userModel.findOne({ userEmail: email }) // Added await here

        let otp = Math.floor(Math.random() * 99999999).toString().slice(0, 6)
        myOTP.set('MYOTP', otp) // Using consistent key name

        if (user) {
            const info = await transporter.sendMail({
                from: '"Ecom Forgot Password OTP" <gayatri8244@gmail.com>',
                to: email,
                subject: "OTP Mail | Forgot Password",
                text: "OTP Mail", // plain‑text body
                html: `<b>OTP ${otp}</b>`, // HTML body
            });

            return res.send({ status: 1, msg: 'OTP send' }) // Added return
        }
        else {
            return res.send({ status: 0, msg: 'Invalid email Id' }) // Added return
        }
    } catch (error) {
        console.error('Error in forgotSendOTP:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

let verifyOTP = (req, res) => {
    try {
        let { otp } = req.body;
        let backendOTP = myOTP.get('MYOTP') // Fixed key name to match forgotSendOTP

        if (backendOTP == otp) {
            return res.send({ status: 1, msg: "OTP verified successfully. you can reset your password" }) // Added return
        }
        else {
            return res.send({ status: 0, msg: "Invalid OTP" }) // Added return
        }
    } catch (error) {
        console.error('Error in verifyOTP:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

let resetPassword = async (req, res) => {
    try {
        let { email, newPassword } = req.body;

        // Hash the new password before storing
        let hashPassword = bcrypt.hashSync(newPassword, saltRounds);

        let updateRes = await userModel.updateOne({ userEmail: email }, {
            $set: {
                userPassword: hashPassword // Fixed: removed duplicate userPassword field
            }
        })

        if (updateRes.modifiedCount > 0) {
            return res.send({ status: 1, msg: "Password reset successfully" }) // Added return
        } else {
            return res.send({ status: 0, msg: "User not found or password not updated" }) // Added return
        }
    } catch (error) {
        console.error('Error in resetPassword:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

let changePassword = async (req, res) => {
    try {
        let { currentPassword, newPassword, userID } = req.body;
        let admin = await userModel.findOne({ userPassword: currentPassword, _id: userID })

        if (admin) {
            if (currentPassword != newPassword) {
                let hashPassword = bcrypt.hashSync(newPassword, saltRounds) // Hash the new password
                let updateRes = await userModel.updateOne({ _id: userID }, {
                    $set: {
                        userPassword: hashPassword // Store hashed password
                    }
                })
                return res.send({ status: 1, msg: "Password change successfully." }) // Added return
            }
            else {
                return res.send({ status: 0, msg: "Old Password or New password Change." }) // Added return
            }
        }
        else {
            return res.send({ status: 0, msg: "Invalid Old Password" }) // Added return
        }
    } catch (error) {
        console.error('Error in changePassword:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}


let dashChangePassword = async (req, res) => {
    try {
        let resObj;
        let { oldPassword, newPassword, confirmPassword, userId } = req.body
        let userData = await userModel.findOne({ _id: userId })

        if (!userData) {
            return res.send({ status: 0, msg: 'User not found' }) // Added return
        }

        let dbPassword = userData.userPassword

        if (bcrypt.compareSync(oldPassword, dbPassword)) {
            if (newPassword == confirmPassword) {
                let hashPassword = bcrypt.hashSync(newPassword, saltRounds)
                await userModel.updateOne({ _id: userId }, {
                    $set: {
                        userPassword: hashPassword
                    }
                })

                resObj = {
                    status: 1,
                    msg: "Password Change"
                }
            }
            else {
                resObj = {
                    status: 0,
                    msg: "New Password Or Confirm Password Not Matched"
                }
            }
        }
        else {
            resObj = {
                status: 0,
                msg: ' Invalid Old Password'
            }
        }

        return res.send(resObj) // Added return
    } catch (error) {
        console.error('Error in dashChangePassword:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

let getUser = async (req, res) => {
    try {
        let { userId } = req.body
        let userData = await userModel.findOne({ _id: userId })

        if (!userData) {
            return res.send({ status: 0, msg: 'User not found' }) // Added return
        }

        let resObj = {
            status: 1,
            userData
        }

        return res.send(resObj) // Added return
    } catch (error) {
        console.error('Error in getUser:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

let googleLogin = async (req, res) => {
    try {
        let { displayName, email, phoneNumber } = req.body
        let checkEmail = await userModel.findOne({ userEmail: email })
        let myRes;

        if (checkEmail) {
            let user = {
                userName: checkEmail.userName,
                id: checkEmail._id
            }
            let token = jwt.sign(user, process.env.TOKENKEY);
            myRes = {
                status: 1,
                msg: "Google Login Successfully",
                user,
                token
            }
        }
        else {
            let insertObj = {
                userName: displayName,
                userEmail: email,
                userPhone: phoneNumber,
            }

            let myUser = await userModel.insertOne(insertObj);
            let user = {
                userName: myUser.userName,
                id: myUser._id
            }
            let token = jwt.sign(user, process.env.TOKENKEY);
            myRes = {
                status: 1,
                msg: "Login Successfully",
                user,
                token
            }
        }

        return res.send(myRes) // Added return
    } catch (error) {
        console.error('Error in googleLogin:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}

let facebookLogin = async (req, res) => {
    try {
        let { firstName, lastName, email } = req.body
        let checkEmail = await userModel.findOne({ userEmail: email })
        let myRes;

        if (checkEmail) {
            let user = {
                userName: checkEmail.userName,
                id: checkEmail._id
            }
            let token = jwt.sign(user, process.env.TOKENKEY);
            myRes = {
                status: 1,
                msg: "Facebook Login Successfully",
                user,
                token
            }
        }
        else {
            let insertObj = {
                userName: `${firstName} ${lastName}`,
                userEmail: email,
            }

            let myUser = await userModel.insertOne(insertObj);
            let user = {
                userName: myUser.userName,
                id: myUser._id
            }
            let token = jwt.sign(user, process.env.TOKENKEY);
            myRes = {
                status: 1,
                msg: " Facebook Login Successfully",
                user,
                token
            }
        }

        return res.send(myRes) // Added return
    } catch (error) {
        console.error('Error in facebookLogin:', error)
        return res.status(500).send({ status: 0, msg: 'Internal server error' })
    }
}


module.exports =
    { register, login, forgotSendOTP, verifyOTP, resetPassword, changePassword, dashChangePassword, getUser, googleLogin, facebookLogin }
