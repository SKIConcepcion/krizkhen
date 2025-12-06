require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const orderRoutes = require('./routes/orderRoute');
const userRoutes = require('./routes/userRoute');
const productRoutes = require('./routes/productRoute');
const inventoryRoutes = require('./routes/inventoryRoute');
const bomRoutes = require('./routes/bomRoute');
const transactionRoutes = require('./routes/transactionRoute');
const orderDetailRoutes = require('./routes/orderDetailRoute');
const customerRoutes = require('./routes/customerRoute');

// express app
const app = express();

// https://krizkhen-floral-design.onrender.com
// http://localhost:3000
// 
app.use(cors({
  origin: ['https://krizkhen-floral-design.vercel.app', 'http://localhost:3000'], 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type'],
}));


// middleware
app.use(express.json())
app.use((req, res, next) => {
    console.log(req.path, req.method)
    next()
})

// routes
app.use('/api/orders/', orderRoutes)
app.use('/api/users/', userRoutes)
app.use('/api/products/', productRoutes)
app.use('/api/inventory/', inventoryRoutes)
app.use('/api/bom/', bomRoutes)
app.use('/api/transactions/', transactionRoutes)
app.use('/api/order-details/', orderDetailRoutes)
app.use('/api/customers/', customerRoutes)

// connect to db
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log('connected to db & listening on port', process.env.PORT)
        })
    })
    .catch((error) => {
        console.log(error)
    })
