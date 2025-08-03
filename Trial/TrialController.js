const StatusCodes = require("../config/errorHandel");
const TrialModel = require("./TrialModel");
const UserModel = require("../User/UserModel");

const TrialController = {
    // Request trial with URL
    requestTrial: async (req, res) => {
        try {
            const { url } = req.body;
            const userId = req.user._id;

            // Check if user already has an active trial
            const existingActiveTrial = await TrialModel.findOne({
                userId,
                status: { $in: ['accepted', 'pending'] }
            });

            if (existingActiveTrial) {
                return res.status(400).send({
                    message: "You already have an active or pending trial request"
                });
            }

            // Create new trial request
            const trialRequest = await TrialModel.create({
                userId,
                url
            });

            res.status(StatusCodes.SUCCESS.code).send({
                message: "Trial request submitted successfully",
                data: trialRequest
            });

        } catch (error) {
            console.error("Request Trial Error:", error);
            res.status(500).send({ message: "Failed to submit trial request" });
        }
    },

    // Admin: Get all trial requests
    getAllTrialRequests: async (req, res) => {
        try {
            const trials = await TrialModel.find()
                .populate('userId', 'name email')
                .sort({ createdAt: -1 });

            res.status(StatusCodes.SUCCESS.code).send({
                message: "Trial requests retrieved successfully",
                data: trials
            });

        } catch (error) {
            console.error("Get Trial Requests Error:", error);
            res.status(500).send({ message: "Failed to get trial requests" });
        }
    },

    // Admin: Accept or reject trial request
    updateTrialStatus: async (req, res) => {
        try {
            const { trialId, status } = req.body;

            if (!['accepted', 'rejected'].includes(status)) {
                return res.status(400).send({ message: "Invalid status" });
            }

            const trial = await TrialModel.findById(trialId);
            if (!trial) {
                return res.status(404).send({ message: "Trial request not found" });
            }

            if (trial.status !== 'pending') {
                return res.status(400).send({ message: "Trial request already processed" });
            }

            if (status === 'accepted') {
                const startDate = new Date();
                const endDate = new Date();
                endDate.setDate(endDate.getDate() + 15); // Set trial end date to 15 days from now

                // Update trial document
                trial.status = status;
                trial.trialStartDate = startDate;
                trial.trialEndDate = endDate;
                await trial.save();

                // Update user's premium status
                await UserModel.findByIdAndUpdate(trial.userId, {
                    isPremium: true,
                    premiumType: 'trial',
                    premiumExpiresAt: endDate
                });

                return res.status(StatusCodes.SUCCESS.code).send({
                    message: "Trial request accepted",
                    data: trial
                });
            } else {
                trial.status = 'rejected';
                await trial.save();

                return res.status(StatusCodes.SUCCESS.code).send({
                    message: "Trial request rejected",
                    data: trial
                });
            }

        } catch (error) {
            console.error("Update Trial Status Error:", error);
            res.status(500).send({ message: "Failed to update trial status" });
        }
    },

    // Get user's trial status
    getUserTrialStatus: async (req, res) => {
        try {
            const userId = req.user._id;
            const trial = await TrialModel.findOne({ userId }).sort({ createdAt: -1 });

            if (!trial) {
                return res.status(404).send({ message: "No trial request found" });
            }

            res.status(StatusCodes.SUCCESS.code).send({
                message: "Trial status retrieved successfully",
                data: trial
            });

        } catch (error) {
            console.error("Get Trial Status Error:", error);
            res.status(500).send({ message: "Failed to get trial status" });
        }
    }
};

module.exports = TrialController; 