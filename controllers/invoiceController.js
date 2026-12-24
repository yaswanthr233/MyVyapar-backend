const Invoice = require('../models/Invoice');
const Product = require('../models/Product');
const mongoose = require('mongoose');

const createInvoice = async (req, res) => {
    const session = await mongoose.startSession();
    try {
        const {
            customerId,
            customerName,
            invoiceDate,
            dueDate,
            products,
            subtotal,
            gstAmount,
            totalAmount,
            status,
            interestRate,
            interestAmount,
            outstandingAmount,
            paidAmount,
            paymentMethod
        } = req.body;

        if (!Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                message: 'Please add at least one product.'
            });
        }
        const quantities = new Map();
        for (const product of products) {
            const quantity = Number(product.quantity);
            if (!mongoose.isValidObjectId(product.productId) || !Number.isSafeInteger(quantity) || quantity <= 0) {
                return res.status(400).json({message: 'Invalid product or quantity'});
            }
            const id = String(product.productId);
            quantities.set(id,(quantities.get(id) || 0) + quantity);
        }
        let savedInvoice;
        await session.withTransaction(async () => {
            for (const [productId, quantity] of quantities) {
                const product = await Product.findOneAndUpdate(
                    {
                        _id: productId,
                        userId: req.user.id,
                        quantity: { $gte: quantity }
                    },
                    {
                        $inc: { quantity: -quantity }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!product) {
                    throw new Error(`Product ${productId} not found or insufficient stock`);
                }
            }
            const invoices = await Invoice.create(
                [{
                    customerId,
                    customerName,
                    invoiceDate,
                    dueDate,
                    products,
                    subtotal,
                    gstAmount,
                    totalAmount,
                    status,
                    interestRate,
                    interestAmount,
                    outstandingAmount,
                    paidAmount,
                    paymentMethod,
                    userId: req.user.id
                }],
                { session }
            );
            savedInvoice = invoices[0];
        });

        return res.status(201).json({message: 'Invoice created successfully',invoice: savedInvoice});

    } catch (error) {
        return res.status(500).json({message: 'Error creating invoice',error: error.message});

    } finally {
        await session.endSession();
    }
};



const getInvoices = async (req, res) => {
    try{
        const invoices = await Invoice.find({userId: req.user.id});
        return res.status(200).json({ invoices: invoices, totalInvoices: invoices.length, totalSales: invoices.reduce((acc, invoice) => acc + invoice.totalAmount, 0), totalOutstanding: invoices.reduce((acc, invoice) => acc + invoice.outstandingAmount, 0)});
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching invoices', error: error.message });
    }
}

module.exports = { createInvoice, getInvoices };