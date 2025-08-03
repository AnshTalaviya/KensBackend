const UserModel = require("../User/UserModel");


const isAdmin = async (req, res, next) => {
  const user = await UserModel.findById(req.user._id); // req.user comes from authMiddleware
  if (user?.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};

module.exports = isAdmin;
