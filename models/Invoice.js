const mongoose = require('mongoose');

const generateInvoiceNumber = () => {
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().slice(0, 10).replace(/-/g, '');
    const randomNumber = Math.random()
    const randomString = randomNumber.toString(36).substring(2, 7).toUpperCase();
    return `INV-${formattedDate}-${randomString}`;
}

const invoiceSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    invoiceNumber: {
        type: String,
        required: true,
        default: generateInvoiceNumber
    },
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    invoiceDate: {
        type: Date,
        required: true,
        default: Date.now
    },
    dueDate: {
        type: Date
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        productName: {
            type: String,
            required: true
        },
        company: {
            type: String,
            default: ''
        },
        hsnCode: {
            type: String,
            default: null
        },
        purchasePrice: {
            type: Number,
            required: true
        },
        actualPrice: {
            type: Number,
            required: true
        },
        sellingPrice: {
            type: Number,
            required: true
        },
        quantity: {
            type: Number,
            required: true
        },
        unit: {
            type: String,
            required: true
        },
        gstRate: {
            type: Number,
            default: 0
        },
        taxInclusive: {
            type: Boolean,
            default: false
        },
        batchNumber: {
            type: String,
            default: null
        },
        manufactureDate: {
            type: Date,
            default: null
        },
        expiryDate: {
            type: Date,
            default: null
        }
    }],
    subtotal: {
        type: Number,
        required: true
    },
    gstAmount: {
        type: Number,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Paid', 'Unpaid', 'Partially Paid'],
        default: 'Unpaid'
    },
    principalOutstanding: {
        type: Number,
        default:0
    },
    interestRate: {
        type: Number,
        default: 2
    },
    interestAmount: {
        type: Number,
        default: 0
    },
    outstandingAmount: {
        type: Number,
        default: 0
    },
    paymentMethod: {
        type: String,
        enum: ['cash', 'upi', 'other'],
        default: 'cash'
    },
    paidAmount: {
        type: Number,
        default: 0
    },
    paymentHistory: [{
        amount: {
            type: Number,
            required: true
        },
        date: {
            type: Date,
            default: Date.now
        },
        method: {
            type: String,
            enum: ['cash', 'upi', 'other'],
            default: 'cash'
        }
    }],
    lastInterestAppliedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

invoiceSchema.index({ userId: 1, invoiceNumber: 1 }, { unique: true });

module.exports = mongoose.model('Invoice', invoiceSchema);