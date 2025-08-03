const express = require("express");
const OrderController = require("./OrderController");
const authMiddleware = require("../Middleware/Auth");

const OrderRouter = express.Router();

// Create a new order
OrderRouter.post("/create",  OrderController.createOrder);

// Upgrade to premium
OrderRouter.post("/upgrade-premium",  OrderController.upgradePremium);

// Get total earnings
OrderRouter.get("/total-earnings",  OrderController.totelErnings);

// Get monthly premium count
OrderRouter.get("/monthly-premium-count",  OrderController.totalMonthPremiumCount);

// Get premium type counts
OrderRouter.get("/premium-type-counts",  OrderController.countPremiumTypes);

// Get monthly total price
OrderRouter.get("/monthly-total-price", OrderController.getMonthlyTotalPrice);

// List all orders
OrderRouter.get("/list", OrderController.listOrders);

module.exports = OrderRouter; 