
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true
        },

        jobRole: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            default: "Not specified"
        },

        applicationDate: {
            type: Date,
            default: Date.now
        },

        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },

        notes: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Application", applicationSchema);
