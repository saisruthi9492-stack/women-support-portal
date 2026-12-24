
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true,
        enum: [
            "Women's Rights",
            "Government Schemes",
            "Helplines",
            "Support Organizations"
        ]
    },

    contact: {
        type: String,
        default: ""
    },

    source: {
        type: String,
        default: ""
    }
});

module.exports = mongoose.model("Resource", resourceSchema);
