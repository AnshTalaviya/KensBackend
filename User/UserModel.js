const { default: mongoose } = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    phonenumber: {
        type: Number,
        required: true,
        validate: {
            validator: function (v) {
                return /^\d{10}$/.test(v);
            },
            message: props => `${props.value} is not validNumber!`
        }
    },
    userimage: {
        type: String,
        default: "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740"
    },
    isPremium: {
        type: Boolean,
        default: false,
    },

    premiumType: {
        type: String,
        enum: ['monthly', 'yearly', null],
        default: null,
    },

    premiumExpiresAt: {
        type: Date,
        default: null,
    },
    role:{
        type:String,
       enum:["user","admin"],
        default:"user"
    },

    // 7-day free trial fields
    isTrial: {
        type: Boolean,
        default: false,
    },
    trialStart: {
        type: Date,
        default: Date.now,
    },
    trialEnd: {
        type: Date,
        default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    },

    createdAt: {
        type: Date,
        default: Date.now,
    },
}, {
    timestamps: true
});

const UserModel = mongoose.model("tbl_users", UserSchema);
module.exports = UserModel;
