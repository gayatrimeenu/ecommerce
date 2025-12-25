let mongoose = require("mongoose");
const { default: slugify } = require("slugify");
let productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20
    },

    parentCategory: { type: mongoose.Types.ObjectId, ref: "category" },
    subCategory: { type: mongoose.Types.ObjectId, ref: "subcategory" },
    subSubcategory: { type: mongoose.Types.ObjectId, ref: "subsubcategory" },
    productMaterail: [{ type: mongoose.Types.ObjectId, ref: "material" }],
    productColor: [{ type: mongoose.Types.ObjectId, ref: "color" }],
    productType: {
        type: String,
        enum: ['1', '2', '3']
    },
    productBestSelling: Boolean,
    productTopRated: Boolean,
    productUpSell: Boolean,
    productActualPrice: String,
    productSellPrice: String,
    productStocks: Number,
    productBackImage: String,
    productGallery: Array,
    productDiscription: String,
    productImage: String,
    productOrder: Number,
    productStatus: Boolean,
    slug: String
})

productSchema.pre('save', function (next) {
    this.slug = slugify(this.productName, { lower: true });
    next();
});

// convert schema into model

let productModel = mongoose.model("product", productSchema)
module.exports = { productModel }