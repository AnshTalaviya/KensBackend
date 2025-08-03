const express = require("express");
const PrimiumController = require("./PrimiumController");
const authMiddleware = require("../Middleware/Auth");

const PremiumRouter = express.Router();

// Create a new premium plan (admin only)
PremiumRouter.post("/create", PrimiumController.createPremiumPlan);

// Edit an existing premium plan (admin only)
PremiumRouter.put("/edit/:id",  PrimiumController.EditPrimium);

// Get all premium plans
PremiumRouter.get("/all", PrimiumController.getAllPlans);

// Get all active premium plans
PremiumRouter.get("/active", PrimiumController.getActivePlans);

// Get a specific premium plan
PremiumRouter.get("/:id", PrimiumController.getPlanById);

// Delete a premium plan (admin only)
PremiumRouter.delete("/delete/:id",PrimiumController.deletePlan);

// Toggle plan active status (admin only)
PremiumRouter.patch("/toggle/:id",  PrimiumController.togglePlanStatus);

module.exports = PremiumRouter; 