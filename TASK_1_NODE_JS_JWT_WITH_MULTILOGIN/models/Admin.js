const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    created_date: {
        type: String
    },
    updated_date: {
        type: String
    }
});

module.exports = mongoose.model("Admin", adminSchema);