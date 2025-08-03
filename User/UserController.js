const StatusCodes = require("../config/errorHandel")
const UserModel = require("./UserModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const UserController = {
    register: async (req, res) => {
        try {
            const { name, email, password, phonenumber, freeTrial } = req.body
            if (!name) return res.status(404).send({ message: "name is require" })
            if (!email) return res.status(404).send({ message: "email is require" })
            if (!password) return res.status(404).send({ message: "password is require" })
            if (!phonenumber || phonenumber.toString().length !== 10) {
                return res.status(404).send({ message: "Phonenumber is required and must be 10 digits" });
            }
            const user = await UserModel.findOne({ email: req.body.email });
            if (user) {
                return res.status(403).send({ mesaage: "user Already exists" })
            }
            const epass = await bcrypt.hashSync(password, 10)
            let trialFields = {
                isTrial: false,
                trialStart: null,
                trialEnd: null
            };
            if (typeof freeTrial === 'string' && freeTrial.trim() !== '') {
                const now = new Date();
                const trialEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
                trialFields = {
                    isTrial: true,
                    trialStart: now,
                    trialEnd: trialEnd
                };
            }
            const result = await UserModel.create({
                ...req.body,
                password: epass,
                ...trialFields
            })
            if (!result) return res.status(StatusCodes.SERVER_ERROR.code).send({ mesaage: StatusCodes.SERVER_ERROR.message })
            return res.status(StatusCodes.SUCCESS.code).send({ mesaage: StatusCodes.SUCCESS.message + "register", })

        } catch (error) {
            console.log(error)
        }
    },
    Login: async (req, res) => {
        try {
            const { emailOrPhone, password } = req.body;
            if (!emailOrPhone) {
                return res.status(404).send({ message: "Email or phone number is required" });
            }

            if (!password) {
                return res.status(404).send({ message: "Password is required" });
            }
            let user;
            // Check if emailOrPhone is a 10-digit number
            if (/^\d{10}$/.test(emailOrPhone)) {
                user = await UserModel.findOne({ phonenumber: Number(emailOrPhone) });
            } else {
                user = await UserModel.findOne({ email: emailOrPhone });
            }
            if (!user) {
                return res.status(StatusCodes.UNAUTHORIZED.code).send({ message: StatusCodes.UNAUTHORIZED.message });
            }
            if (!bcrypt.compareSync(password, user.password)) return res.status(401).send({ message: "Invaild Password" })
            let paylod = user._doc
            delete paylod.password
            const token = jwt.sign(paylod, process.env.jwt_secrate, { expiresIn: "1d" })
            if (!token) return res.status(500).send({ message: S_W_W })
            // return res.status(200).send({ message: Success, token, result })
            return res.status(StatusCodes.SUCCESS.code).send({ message: "Login successful", token });
        } catch (error) {
            console.log(error);
            return res.status(500).send({ message: "Internal server error", error: error.message });
        }
    },
    userinfo: async (req, res) => {
        try {
            const { token } = req.params
            const decode = await jwt.verify(token, process.env.jwt_secrate)
            if (!decode) return res.status(500).send({ message: "internal server errorr" })
            return res.status(200).send({ message: "succsess", decode })

        } catch (error) {
            console.log(error)
        }
    },
    userEdit: async (req, res) => {
        try {
            const { id } = req.params
            const result = await UserModel.findByIdAndUpdate({ _id: id }, { ...req.body })
            console.log(result)
            if (!result) return res.status(500).send({ message: "internal server erorr" })
            return res.status(200).send({ message: "user info updated " })
        } catch (error) {
            console.log(error)
        }
    },

    // List all users and return total count
    listUsers: async (req, res) => {
        try {
            const users = await UserModel.find();
            res.status(200).json({
                total: users.length,
            });
        } catch (error) {
            console.error("Error listing users:", error);
            res.status(500).json({ message: "Server error" });
        }
    }

}

module.exports = UserController