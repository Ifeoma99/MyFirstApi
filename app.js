// import express from 'express';
const express = require('express');
const app = express();

// In-memory storage for products
let products = [];

// Define your middleware 
app.use(express.json());

// define your routes

// GET: Home route
app.get('/', (req, res) => {
    res.send('Hello World');
});

// GET: API data
app.get('/api/data', (req, res) => {
    const data = {
        message: 'This is some data from the API',
        timestamp: new Date()
    };
    res.json(data);
});

// POST: Create a new product
app.post('/products', (req, res) => {

    const { name, price, description } = req.body;

    const newProduct = {
        id: Date.now(),
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
});

// GET: Retrieve all products
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

// GET: Retrieve a product by ID
app.get('/products/:id', (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json(product);
});

// PUT: Update a product by ID
app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, price, description } = req.body;

    product.name = name;
    product.price = price;
    product.description = description;

    res.status(200).json({
        message: 'Product updated successfully',
        product: product
    });
});

// DELETE: Delete a product by ID
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(item => item.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(productIndex, 1);

    res.status(200).json({
        message: 'Product deleted successfully'
    });
});

// Define your port and start the server
const PORT = 30046;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});