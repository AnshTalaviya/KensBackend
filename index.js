const express = require("express")
require("dotenv").config()
const cors = require("cors")
const db = require("./config/DB")
const UserRouter = require("./User/UserRoutes")
const MoviseRouter = require("./Movise/MoviseRoutes")
const Supportrouter = require("./Support/support.routes")
const OrderRouter = require("./Order/OrderRoutes")
const PremiumRouter = require("./Premium/PremiumRoutes")
const SliderRouter = require("./Slider/SliderRoutes")
const TrialRouter = require("./Trial/TrialRoutes")
const app = express()
app.use(express.json())
// app.use(cors())
const corsOptions = {
  origin: "*", // You can also allow specific multiple origins here
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS',"PATCH"],
  credentials: false, // ✅ keep false if using '*'
};

app.use(cors(corsOptions));
app.use(express.urlencoded())
app.use('/videos', express.static('uploads/videos'));
db()
app.use("/user",UserRouter)
app.use("/movise",MoviseRouter)
app.use("/support",Supportrouter)
app.use("/order",OrderRouter)
app.use("/premium",PremiumRouter)
app.use("/slider",SliderRouter)
app.use("/trial",TrialRouter)
const port = process.env.PORT||7000
app.listen(port,()=>{
    console.log(`sarver is stated  ${port}`)
})
