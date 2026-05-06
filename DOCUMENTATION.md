# Documentação do Projeto Backend

## 1. Tecnologia Escolhida
A tecnologia escolhida para este backend foi **Node.js** com o framework **Express**. Essa escolha foi feita por ser uma das opções exigidas e por proporcionar grande agilidade na criação de APIs REST e na integração com APIs externas de forma assíncrona, sendo amplamente utilizada no mercado. O pacote **axios** foi utilizado como cliente HTTP para facilitar a comunicação com a API externa.

## 2. API Utilizada
A API externa consumida neste projeto é a **AwesomeAPI (Cotações de Moedas)**, uma API pública e gratuita que fornece a cotação de diversas moedas do mundo em relação ao Real Brasileiro (BRL) e outras moedas. 
- **Endpoint consumido:** `https://economia.awesomeapi.com.br/json/last/:moeda-BRL`

## 3. Descrição do Funcionamento
O fluxo da aplicação funciona da seguinte maneira:
1. O **cliente** faz uma requisição `GET` para a nossa API no endpoint `/api/quote/:currency`, onde `:currency` é o código de 3 letras da moeda desejada (ex: `USD` para Dólar, `EUR` para Euro, `BTC` para Bitcoin).
2. O **Backend (Express)** recebe a requisição através de sua camada de rotas (`quoteRoutes`) e a repassa para o controlador (`quoteController`).
3. O controlador aciona o serviço (`quoteService`), passando a moeda solicitada.
4. O serviço faz uma chamada HTTP para a **AwesomeAPI** e obtém os dados brutos da cotação.
5. O serviço **trata os dados**, extraindo e renomeando apenas os campos relevantes através de um **DTO (Data Transfer Object)** (`QuoteDTO`), garantindo um padrão de resposta (nome da moeda, valor de compra, valor de venda, variação percentual e data da consulta).
6. O DTO populado retorna ao controlador que o envia de volta ao cliente com o status HTTP correto (`200 OK`).
7. Caso ocorra algum erro (moeda não encontrada, API externa fora do ar, requisição mal formada), um middleware de erro global (`errorHandler`) captura a exceção e retorna um erro JSON padronizado.

## 4. Como Executar e Evidências
1. Faça o clone ou extraia o código fonte do projeto.
2. No terminal, dentro da pasta raiz (`c:\laboratorio`), rode:
   ```bash
   npm install
   ```
3. Crie um arquivo `.env` na raiz do projeto (se já não existir) com:
   ```
   PORT=3000
   EXTERNAL_API_URL=https://economia.awesomeapi.com.br/json/last/
   ```
4. Inicie o servidor:
   ```bash
   node src/server.js
   ```
5. Acesse no Postman ou no navegador a URL:
   - `http://localhost:3000/api/quote/USD`
