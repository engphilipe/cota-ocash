const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '../data/favorites.json');

// Helper para ler os dados
const readData = () => {
    try {
        const data = fs.readFileSync(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Helper para escrever os dados
const writeData = (data) => {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
};

exports.getAllFavorites = (req, res, next) => {
    try {
        const favorites = readData();
        res.status(200).json(favorites);
    } catch (error) {
        next(error);
    }
};

exports.addFavorite = (req, res, next) => {
    try {
        const { currency, alias } = req.body;
        
        if (!currency || currency.length !== 3) {
            return res.status(400).json({ error: 'Código da moeda inválido (deve ter 3 letras).' });
        }

        const favorites = readData();
        
        const newFavorite = {
            id: Date.now().toString(),
            currency: currency.toUpperCase(),
            alias: alias || currency.toUpperCase()
        };

        favorites.push(newFavorite);
        writeData(favorites);

        res.status(201).json(newFavorite);
    } catch (error) {
        next(error);
    }
};

exports.updateFavorite = (req, res, next) => {
    try {
        const { id } = req.params;
        const { alias } = req.body;

        const favorites = readData();
        const index = favorites.findIndex(f => f.id === id);

        if (index === -1) {
            return res.status(404).json({ error: 'Favorito não encontrado.' });
        }

        favorites[index].alias = alias || favorites[index].alias;
        writeData(favorites);

        res.status(200).json(favorites[index]);
    } catch (error) {
        next(error);
    }
};

exports.deleteFavorite = (req, res, next) => {
    try {
        const { id } = req.params;
        
        const favorites = readData();
        const newFavorites = favorites.filter(f => f.id !== id);

        if (favorites.length === newFavorites.length) {
            return res.status(404).json({ error: 'Favorito não encontrado.' });
        }

        writeData(newFavorites);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
