let express = require("express")
const { register, login, forgotSendOTP, verifyOTP, resetPassword, changePassword, dashChangePassword, getUser, googleLogin, facebookLogin } = require("../../controlles/web/userAuthController")
const multer = require("multer")
const { checkToken } = require("../../middleware/checkToken")

let userAuthRoutes = express.Router()
let uploads = multer()
userAuthRoutes.post('/register', uploads.none(), register)
userAuthRoutes.post('/login', uploads.none(), login)
userAuthRoutes.post('/send-otp', forgotSendOTP)
userAuthRoutes.post('/verify-otp', verifyOTP)
userAuthRoutes.post('/reset-password', resetPassword)
userAuthRoutes.post('/change-password', changePassword)
userAuthRoutes.post('/dash-change-password', checkToken, dashChangePassword)
userAuthRoutes.get('/get-user', getUser)
userAuthRoutes.post('/google-login', googleLogin)
userAuthRoutes.post('/facebook-login', facebookLogin)


module.exports = { userAuthRoutes }