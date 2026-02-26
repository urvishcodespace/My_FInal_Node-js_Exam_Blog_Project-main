require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Successfully'))
    .catch(err => console.error('Could not connect to MongoDB', err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '..', 'frontend', 'public')));

// Set View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'frontend', 'views'));

// Global Auth Middleware
const { authenticate } = require('./middlewares/authMiddleware');
app.use(authenticate);

// Import Routes
const authRoutes = require('./routes/authRoutes');
const articleRoutes = require('./routes/articleRoutes');

// Use Routes
app.use('/auth', authRoutes);
app.use('/articles', articleRoutes);

// Home route
app.get('/', (req, res) => {
    res.redirect('/articles');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
