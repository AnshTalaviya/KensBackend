const jwt = require('jsonwebtoken');
const UserModel = require('../User/UserModel');
require("dotenv").config()


const authMiddleware = async (req, res, next) => {
  const {token} = req.body
  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.jwt_secrate);
    const user = await UserModel.findById(decoded.id);
    if (!user) throw new Error();

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authMiddleware;
