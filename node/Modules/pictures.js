const mongoose = require("mongoose")
const pictureSchema = new mongoose.Schema({
    urlPic: {
        type: String
    },
    pictureName: {
        type: String,
        required: true,
        uniq: true
    },
    Painter:
    {
        type: String,
        required: true
    },
    description:
    {
        type: String,
        required: true,
    },
    price:
    {
        type: Number,
        required: true
    },
    amount: {
        type: Number,
        default: 1
    }

}, { timestamps: true })
module.exports = mongoose.model("Picture", pictureSchema)


