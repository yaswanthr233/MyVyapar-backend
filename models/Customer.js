const mongoose = require('mongoose');

const customerShema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    customerName: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        default:null
    },
    customerPhoneNumber: {
        type: Number,
        default:null
    },
    customerAddress: {
        type: String,
        default:null
    },
    village: {
        type: String,
        default:null
    },
    creditEnabled: {
        type: Boolean,
        default:false
    },
    outstanding:{
        type: Number,
        default:0
    },
    totalPurchases:{
        type: Number,
        default:0
    },
   productsPurchased:[{
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    productName: {
        type: String,
        required: true
    },
    productUrl:{
        type: String,
        default:null
    },
    quantity: {
        type: Number,
        required: true,
        default: 0
    },
    unit: {
        type: String,
        required: true,
        default: ""
    },
    purchaseDate:{
        type: Date,
        default: Date.now
    },
    price:{
        type: Number,
        required: true,
        default: 0
    },
    totalPrice:{
        type: Number,
        required: true,
        default: 0
    }
   }
   ]
})

module.exports = mongoose.model('Customer', customerShema);