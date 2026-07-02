const mongoose = require("mongoose");

const userModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        require: true,
        unique: true
    },


    password: {
        type: String,
        require: true
    },

    role: {
        type: String,
        enum:['user', 'admin'],
        default: 'user'
    }

})

module.exports = mongoose.model("user", userModel)