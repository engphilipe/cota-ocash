class QuoteDTO {
    constructor(data, currency) {
        this.moedaOrigem = currency;
        this.moedaDestino = 'BRL';
        this.nome = data.name;
        this.cotacaoCompra = parseFloat(data.bid);
        this.cotacaoVenda = parseFloat(data.ask);
        this.variacaoPercentual = parseFloat(data.pctChange);
        this.dataConsulta = data.create_date;
    }
}

module.exports = QuoteDTO;
