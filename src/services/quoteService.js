const axios = require('axios');
const QuoteDTO = require('../dtos/QuoteDTO');

exports.fetchQuote = async (currency) => {
    const pair = `${currency}-BRL`;
    const pairKey = `${currency}BRL`;
    const baseUrl = process.env.EXTERNAL_API_URL || 'https://economia.awesomeapi.com.br/json/last/';
    
    try {
        const response = await axios.get(`${baseUrl}${pair}`);
        
        // Formatar e tratar os dados
        const rawData = response.data[pairKey];
        
        if (!rawData) {
            throw new Error('Moeda não encontrada ou dados indisponíveis.');
        }

        // Utilizando o DTO para formatar e padronizar os dados
        const quoteDTO = new QuoteDTO(rawData, currency);

        return quoteDTO;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            const notFoundError = new Error(`Cotação não encontrada para a moeda: ${currency}`);
            notFoundError.status = 404;
            throw notFoundError;
        }
        
        // Log para debug interno (pode ser substituído por um logger real)
        console.error('Erro no serviço da API Externa:', error.message);
        
        const genericError = new Error('Erro ao consumir a API externa.');
        genericError.status = 502; // Bad Gateway
        throw genericError;
    }
};
