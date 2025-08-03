const { default: mongoose } = require("mongoose");

const TrialSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "tbl_users",
        required: true
    },
    url: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    },
    trialStartDate: {
        type: Date
    },
    trialEndDate: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const TrialModel = mongoose.model("tbl_trial", TrialSchema);

module.exports = TrialModel; 