const { default: mongoose } = require("mongoose")
require("dotenv").config()
async function db() {
    try {
        await mongoose.connect(process.env.MONGOOSEURL)
        console.log("Db is connected")
    } catch (error) {
        console.log(error)
        console.log("Db  connecstion loos")
    }
}

module.exports  = db