const { default: mongoose } = require("mongoose");

const OrderSchema = new mongoose.Schema({
    userid: {
      type: mongoose.Types.ObjectId,
      ref: "tbl_users",
      required: true
    },
  
    premiumType: {
      type: String,
      enum: ['monthly', 'yearly',],
      default: "monthly"
    },
  
    price: {
      type: Number,
      required: true
    },
  
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending'
    },
    url:{
      type:String
    },
    paymentId: {
      type: String
      
    },
  
    createdAt: {
      type: Date,
      default: Date.now
    },
  
    expiresAt: {
      type: Date
    }
  });

  let OrderModel = mongoose.model("tbl_order",OrderSchema)

  module.exports = OrderModel
  