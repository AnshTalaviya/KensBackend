const Razorpay = require("razorpay");
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});
require('dotenv').config();
const StatusCodes = require("../config/errorHandel");
const OrderModel = require("./OrderModel");
const UserModel = require("../User/UserModel");

const OrderController = {
    createOrder: async (req, res) => {
        try {
        const { userid, premiumType, price,days } = req.body
        if (!userid || !premiumType || !price) return res.status(404).send({ message: StatusCodes.BAD_REQUEST.message })
            const now = new Date();
        const expireDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
        const result = await OrderModel.create({ ...req.body,expiresAt:expireDate})
        if (!result) {
            return res.status(StatusCodes.SERVER_ERROR.code).send({
                message: StatusCodes.SERVER_ERROR.message
            });
        }
       const options = {
  amount: price * 100, // ✅ paise ma
  currency: "INR",
  receipt: result._id || `receipt_${Date.now()}`,
  payment_capture: 1,
};


        const order = await razorpay.orders.create(options);
        const data = {
            ...result,
            _id:result._id,
            razorpayDetails: { ...order, api_key: "rzp_test_zGCQXPmnJfWXkO" }
        };

        return res.status(StatusCodes.SUCCESS.code).send({ message: StatusCodes.SUCCESS.message, data })
       } catch (error) {
        console.log(error)
       }
    },
    // upgradePremium: async (req, res) => {
    //     try {
    //         const { type, orderId, razorpay_order_id, razorpay_payment_id } = req.body;
    //         console.log(req.body)
    //         let payment = await razorpay.payments.fetch(razorpay_payment_id)
    //         if (!payment) return res.status(500).send({ message: "Somthing went wrong" })
    //         if (payment.status === "captured" || payment.status === "created") {
    //             await OrderModel.updateOne({ _id: orderId }, { paymentStatus: "completed" })
    //             await UserModel.findByIdAndUpdate( {
    //                 isPremium: true,
    //                 premiumType: type,
    //             });
    //             return res.status(200).send({ message: "Success", paymentStatus: "success", orderId })
    //         }
    //         res.json({ message: `Upgraded to ${type} premium`,});
    //     } catch (error) {
    //         console.log(error)
    //     }
    // },

    upgradePremium: async (req, res) => {
        try {
          const { type, orderId, razorpay_order_id, razorpay_payment_id, user } = req.body;
      
          if (!orderId || !razorpay_payment_id || !user || !user._id) {
            return res.status(400).send({ message: "Missing required fields" });
          }
      
          // 1. Fetch payment from Razorpay
          const payment = await razorpay.payments.fetch(razorpay_payment_id);
      
          if (!payment || payment.status !== "captured") {
            // Delete the order if it was created
            await OrderModel.findByIdAndDelete({_id:orderId});
            return res.status(400).send({ message: "Payment not successful" });
          }
      
          // Optional: Cross-check amount
          const orderDoc = await OrderModel.findById(orderId);
          if (!orderDoc) {
            return res.status(404).send({ message: "Order not found" });
          }
      
        //   if (payment.amount !== orderDoc.razorpayDetails.amount) {
        //     return res.status(400).send({ message: "Payment amount mismatch" });
        //   }
      
          // 2. Mark order as complete
          await OrderModel.findByIdAndUpdate(orderId, {
            paymentStatus: "completed",
            razorpay_payment_id,
            razorpay_order_id,
          });
      
          // 3. Update user premium status
          await UserModel.findByIdAndUpdate(user._id, {
            isPremium: true,
            premiumType: type,
          });
      
          return res.status(200).send({
            message: "Premium upgraded successfully",
            paymentStatus: "success",
            orderId,
          });
        } catch (error) {
          console.error(error);
          return res.status(500).send({ message: "Server error" });
        }
      },
      
    totelErnings: async (req, res) => {
        try {
            const result = await OrderModel.find(); // બધા orders લાવો

            // Reduce થી total price count કરો
            const TotalPrice = result.reduce((sum, order) => sum + (order.price || 0), 0);

            res.status(200).send(TotalPrice.toString()); // એક જ નંબર return કરો

        } catch (error) {
            console.log("Error calculating total earnings:", error);
            res.status(500).send("0");
        }

    },
    totalMonthPremiumCount: async (req, res) => { 
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        try {
            const result = await OrderModel.aggregate([
                {
                    $match: {
                        isPremium: true // ફક્ત premium orders
                    }
                },
                {
                    $group: {
                        _id: { $month: "$createdAt" }, // createdAt થી મહિનો કાઢવો
                        count: { $sum: 1 }  // મહિના માટે premium ordersની સંખ્યા
                    }
                },
                {
                    $sort: { "_id": 1 } // મહિના મુજબ sort
                }
            ]);
    
            // દરેક મહિના માટે data તૈયાર કરો
            const viewData = Array.from({ length: 12 }, (_, index) => {
                const month = index + 1;
                const found = result.find(item => item._id === month);
                return {
                    name: monthNames[index],
                    premiumCount: found ? found.count : 0
                };
            });
    
            res.status(200).json(viewData);
        } catch (error) {
            console.error("Error fetching monthly premium counts:", error);
            res.status(500).json({ message: "Server error" });
        }
    },
    
    countPremiumTypes: async (req, res) => {
        try {
            const result = await OrderModel.aggregate([
                {
                    $match: { premiumType: { $in: ["monthly", "yearly"] } }
                },
                {
                    $group: {
                        _id: "$premiumType",
                        count: { $sum: 1 }
                    }
                }
            ]);

            // default values monthly/yearly = 0
            const monthly = result.find(r => r._id === "monthly")?.count || 0;
            const yearly = result.find(r => r._id === "yearly")?.count || 0;

            res.status(200).json([
                { type: "Monthly", count: monthly },
                { type: "Yearly", count: yearly }
            ]);
        } catch (error) {
            console.error("Error in countPremiumTypes:", error);
            res.status(500).json({ message: "Server Error" });
        }
    },
    getMonthlyTotalPrice :async (req, res) => {
        try {
          const result = await OrderModel.aggregate([
            {
              $match: {
                createdAt: { $exists: true }
              }
            },
            {
              $group: {
                _id: { $month: "$createdAt" },
                totalPrice: { $sum: "$price" }
              }
            },
            {
              $sort: { _id: 1 }
            }
          ]);
      
          const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
          const monthlyData = Array.from({ length: 12 }, (_, i) => {
            const monthEntry = result.find(item => item._id === i + 1);
            return {
              name: monthNames[i],
              premium: monthEntry ? monthEntry.totalPrice : 0
            };
          });
      
          res.status(200).json(monthlyData);
        } catch (error) {
          console.error("Error in getMonthlyTotalPrice:", error);
          res.status(500).json({ message: "Server error" });
        }
      },
    

    // List all orders
    listOrders: async (req, res) => {
        try {
            const orders = await OrderModel.find().sort({ createdAt: -1 }).populate("userid");
            res.status(200).json(orders);
        } catch (error) {
            console.error("Error listing orders:", error);
            res.status(500).json({ message: "Server error" });
        }
    },

}


module.exports = OrderController