const Customer = require('../models/Customer');

const createCustomer = async (req, res) => {
    try{
        const { customerName, customerEmail, customerPhoneNumber, customerAddress, village, creditEnabled, outstanding, totalPurchases,productsPurchased } = req.body;
        const customer = new Customer({
            customerName,
            customerEmail,
            customerPhoneNumber,
            customerAddress,
            village,
            creditEnabled,
            outstanding,
            totalPurchases,
            productsPurchased,
            userId: req.user.id
        });
        const savedCustomer = await customer.save();
        res.status(201).json({ message: 'Customer created successfully', customers: savedCustomer});
    } catch (error) {
        res.status(500).json({ message: 'Error creating customer', error: error.message });
    }
}

const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({ userId: req.user.id });
        res.status(200).json({customers, totalCustomers: customers.length, totalPurchases: customers.reduce((acc, customer) => acc + customer.totalPurchases, 0), outstanding: customers.reduce((acc, customer) => acc + customer.outstanding, 0)});
    } catch (error) {
        res.status(500).json({ message: 'Error fetching customers', error: error.message });
    }
}

const getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findOne({ _id: req.params.id, userId: req.user.id });
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json(customer);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching customer', error: error.message });
    }
}

const deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json({ message: 'Customer deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting customer', error: error.message });
    }
}



module.exports = {createCustomer, getCustomers, getCustomerById, deleteCustomer};