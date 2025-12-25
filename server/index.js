const express = require("express");
const mongoose = require('mongoose');
const { adminRoutes } = require("./App/routes/admin/adminRoutes")
const { adminModel } = require("./App/models/adminModel");
const { webRoutes } = require("./App/routes/web/webRoutes");
const app = express();
const cors = require("cors");
require("dotenv").config();


// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/upload/category", express.static("upload/category"));
app.use("/upload/product", express.static("upload/product"));
app.use("/upload/subcategory", express.static("upload/subcategory"));
app.use("/upload/subsubcategory", express.static("upload/subsubcategory"));
app.use("/upload/slider", express.static("upload/slider"));


app.use("/admin", adminRoutes);//http://localhost:8000/admin
app.use("/web", webRoutes);//http://localhost:8000/web

// 404 handler - must be after all routes
app.use((req, res) => {
    res.status(404).send({ status: 0, msg: 'Route not found' });
});

// Global error handling middleware - must be after all routes and 404 handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err.stack);
    res.status(500).send({ status: 0, msg: 'Internal server error' });
});

// MongoDB Connection
// mongoose.connect(process.env.MONGODB_URI)
mongoose.connect(`mongodb://127.0.0.1:27017/ecomfurniturenewg`)
    .then(async (res) => {

        let checkAdmin = await adminModel.find() //[] ==0

        if (checkAdmin.length == 0) { //True
            adminModel.insertOne(
                {
                    adminEmail: process.env.ADMINEMAIL,
                    adminPassword: process.env.ADMINPASSWORD
                }
            )
        }

        console.log("DB Connect")
        app.listen(process.env.PORT)

    })

