const express = require("express");
const SliderController = require("./Slider.controller");
const authMiddleware = require("../Middleware/Auth");
const upload = require("../Middleware/Multer");

const SliderRouter = express.Router();

// Add new slide
SliderRouter.post("/add", authMiddleware, upload.single('img'), SliderController.AddSlide);

// Get all slides
SliderRouter.get("/list", SliderController.ListSlider);

// Remove slide by ID
SliderRouter.delete("/remove/:id", authMiddleware, SliderController.removeSlide);

module.exports = SliderRouter; 