const express = require("express");
const TrialController = require("./TrialController");
const authMiddleware = require("../Middleware/Auth");
const adminMiddleware = require("../Middleware/Admin");

const TrialRouter = express.Router();

// User routes
TrialRouter.post("/request", authMiddleware, TrialController.requestTrial);
TrialRouter.get("/status", authMiddleware, TrialController.getUserTrialStatus);

// Admin routes
TrialRouter.get("/all", authMiddleware, adminMiddleware, TrialController.getAllTrialRequests);
TrialRouter.post("/update-status", authMiddleware, adminMiddleware, TrialController.updateTrialStatus);

module.exports = TrialRouter; 