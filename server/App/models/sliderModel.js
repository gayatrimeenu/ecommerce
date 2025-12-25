let mongoose = require("mongoose");
const { default: slugify } = require("slugify");
let sliderSchema = new mongoose.Schema({
    sliderName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20,
        unique: true
    },
    sliderImage: String,
    sliderOrder: Number,
    sliderStatus: Boolean,
    slug: String
})

sliderSchema.pre('save', function (next) {
    this.slug = slugify(this.sliderName, { lower: true });
    next();
});

// convert schema into model

let sliderModel = mongoose.model("slider", sliderSchema)
module.exports = { sliderModel }