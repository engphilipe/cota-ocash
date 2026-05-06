const express = require('express');
const path = require('path');
const quoteRoutes = require('./routes/quoteRoutes');
const favoritesRoutes = require('./routes/favoritesRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Servir arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, '../public')));

// Middlewares
app.use(express.json());

// Routes
app.use('/api', quoteRoutes);
app.use('/api/favorites', favoritesRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
