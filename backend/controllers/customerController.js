const Customer = require('../models/customerModel')
const mongoose = require('mongoose')


const getAllCustomers = async (req, res) => {
    const customers = await Customer.find({}).sort({ createdAt: -1 });
    res.status(200).json(customers);
};


const getCustomer = async (req, res) => {
    const { customer_id } = req.params;

    if (!customer_id) {
        return res.status(400).json({ error: 'Customer ID is required' });
    }

    try {
        const customer = await Customer.findOne({ customer_id });

        if (!customer) {
            return res.status(404).json({ error: 'No customer found with that contact number' });
        }

        res.status(200).json(customer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



const createCustomer = async (req, res) => {
    const { customer_name, contact_no } = req.body;

    try {
        const existingCustomer = await Customer.findOne({ contact_no });
        if (existingCustomer) {
            return res.status(200).json(existingCustomer);
        }

        const lastCustomer = await Customer.findOne().sort({ customer_id: -1 });

        let newCustomerId = 1;
        if (lastCustomer && lastCustomer.customer_id) {
            newCustomerId = lastCustomer.customer_id + 1;
        }

        const customer = await Customer.create({
            customer_id: newCustomerId,
            customer_name,
            contact_no
        });

        res.status(201).json(customer);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};



const deleteAllCustomers = async (req, res) => {
    try {
        await Customer.deleteMany({});
        res.status(200).json({ message: 'All customers deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



module.exports = {
    getAllCustomers,
    createCustomer,
    getCustomer,
    deleteAllCustomers
}
