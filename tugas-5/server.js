const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const JSON_PLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/users';

// Middleware
app.use(cors());
app.use(express.json());

// CREATE - Tambah user baru
app.post('/users', async (req, res) => {
    try {
        const { name, email, phone, website, company, address } = req.body;

        // Validasi input
        if (!name || !email) {
            return res.status(400).json({
                error: 'Name and email are required'
            });
        }

        // Data user baru
        const newUser = {
            name,
            email,
            phone: phone || '',
            website: website || '',
            company: company || {
                name: 'Default Company',
                catchPhrase: 'Default catchphrase',
                bs: 'Default bs'
            },
            address: address || {
                street: 'Default Street',
                suite: 'Default Suite',
                city: 'Default City',
                zipcode: '00000',
                geo: {
                    lat: '0.0000',
                    lng: '0.0000'
                }
            }
        };

        // Simulasi CREATE ke JSONPlaceholder
        const response = await axios.post(JSON_PLACEHOLDER_URL, newUser);

        res.status(201).json({
            message: 'User created successfully',
            user: response.data,
            id: response.data.id // JSONPlaceholder akan mengembalikan ID baru
        });

    } catch (error) {
        console.error('Error creating user:', error.message);
        res.status(500).json({
            error: 'Failed to create user',
            details: error.message
        });
    }
});

// DELETE - Hapus user
app.delete('/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;

        // Validasi ID
        if (!userId || isNaN(userId)) {
            return res.status(400).json({
                error: 'Valid user ID is required'
            });
        }

        // Simulasi DELETE ke JSONPlaceholder
        const response = await axios.delete(`${JSON_PLACEHOLDER_URL}/${userId}`);

        res.status(200).json({
            message: 'User deleted successfully',
            deletedUserId: userId,
            response: response.data
        });

    } catch (error) {
        console.error('Error deleting user:', error.message);
        res.status(500).json({
            error: 'Failed to delete user',
            details: error.message
        });
    }
});

// GET all users (untuk testing)
app.get('/users', async (req, res) => {
    try {
        const response = await axios.get(JSON_PLACEHOLDER_URL);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// GET user by ID (untuk testing)
app.get('/users/:id', async (req, res) => {
    try {
        const response = await axios.get(`${JSON_PLACEHOLDER_URL}/${req.params.id}`);
        res.json(response.data);
    } catch (error) {
        res.status(404).json({ error: 'User not found' });
    }
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'User Management API',
        endpoints: {
            'GET /users': 'Get all users',
            'GET /users/:id': 'Get user by ID',
            'POST /users': 'Create new user',
            'DELETE /users/:id': 'Delete user by ID'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API endpoints available at http://localhost:${PORT}/users`);
});