const errorHandler = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Erro interno do servidor';

    console.error(`[Error] ${status} - ${message}`);

    res.status(status).json({
        error: {
            status: status,
            message: message
        }
    });
};

module.exports = errorHandler;
