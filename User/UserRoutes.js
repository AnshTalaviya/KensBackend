const express = require("express")
const UserController = require("./UserController")
const authMiddleware = require("../Middleware/Auth")
const UserRouter = express.Router()
 UserRouter.post("/register",UserController.register)
 UserRouter.post("/login",UserController.Login)
 UserRouter.get("/userinfo/:token",UserController.userinfo)
 UserRouter.put("/edit/:id",UserController.userEdit)
 UserRouter.get("/list", UserController.listUsers)
//  UserRouter.post("/upgrade",authMiddleware,UserController.upgradePremium)


 module.exports = UserRouter