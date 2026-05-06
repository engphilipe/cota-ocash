const express = require('express');
const router = express.Router();
const quoteController = require('../controllers/quoteController');

// Endpoint para obter a cotação de uma moeda para Real Brasileiro (BRL)
router.get('/quote/:currency', quoteController.getQuote);

module.exports = router;
