const mongoose = require("mongoose")

const SilderSchema = new mongoose.Schema({
    img: {
        type: String,
        required: true
    },
    MoviesId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "tbl_Movie",
        required: true
    },
    
})

const sliderModel= mongoose.model("tbl_slider",SilderSchema)

module.exports = sliderModel