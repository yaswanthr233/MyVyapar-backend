const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    phoneNumber:{
        type: String,
        required: true,
        unique: true,
        length: 10,
    },
    password:{
        type: String,
        required: true,
        constraints: {
            minlength: 6,
            maxlength: 20,
        }
    },
    avatarUrl:{
        type: String,
        default: null,
    },
    status:{
        type: String,
        default: "active",
    },
    businessName:{
        type: String,
        default: null,
    },
    businessType:{
        type: String,
        default: null,
    },
    address:{
        type: String,
        default: null,
    },
    gstNumber:{
        type: String,
        default: null,
    },
    licenseNumber:{
        type: String,
        default: null,
    },
    interestMethod:{
        type: String,
        default: "simple",
        enum: ["simple", "compound"],
    },
    paymentAdjustmentMethod: {
        type: String,
        default: "principal_first",
        enum: ["principal_first", "interest_first"],
    },
    interestRate:{
        type: Number,
        default: 2,
    },
    lastLogin:{
        type: Date,
        default: Date.now,
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
    role:{
        type: String,
        default: "user",
        enum: ["user", "admin"],
    },
    signature:{
        type: String,
        default: null,
    }
})

module.exports = mongoose.model('User', userSchema);