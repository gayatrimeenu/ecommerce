let express = require("express");
const { adminLogin, forgotSendOTP, verifyOTP, resetPassword, changePassword, insertCompanyProfile, getCompanyProfile } = require("../../controlles/admin/adminauthController");
let adminauthRoutes = express.Router();


adminauthRoutes.post('/login', adminLogin)
adminauthRoutes.post('/send-otp', forgotSendOTP)
adminauthRoutes.post('/verify-otp', verifyOTP)
adminauthRoutes.post('/reset-password', resetPassword)
adminauthRoutes.post('/change-password', changePassword)
adminauthRoutes.post('/insert-profile', insertCompanyProfile);
adminauthRoutes.get('/view-profile', getCompanyProfile)

module.exports = { adminauthRoutes }

