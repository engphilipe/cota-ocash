const quoteService = require('../services/quoteService');

exports.getQuote = async (req, res, next) => {
    try {
        const currency = req.params.currency.toUpperCase();
        
        // Basic validation
        if (!currency || currency.length !== 3) {
            return res.status(400).json({ error: 'Moeda inválida. Use o formato de 3 letras, como USD ou EUR.' });
        }

        const quoteData = await quoteService.fetchQuote(currency);
        
        return res.status(200).json(quoteData);
    } catch (error) {
        // Pass error to global error handler
        next(error);
    }
};
