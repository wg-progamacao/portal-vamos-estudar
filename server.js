const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;;

// Permite que o Node entregue os arquivos de estilo (CSS) e scripts (JS)
app.use(express.static(__dirname));

// ROTA PRINCIPAL: Quando acessar http://localhost:3000, entrega a Home
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ROTA DA COMUNIDADE: Se o usuário acessar /comunidade
app.get('/comunidade', (req, res) => {
    res.sendFile(path.join(__dirname, 'comunidade.html'));
});

// ROTA DO CRONOGRAMA: Se o usuário acessar /cronograma
app.get('/cronograma', (req, res) => {
    res.sendFile(path.join(__dirname, 'cronograma.html'));
});

// Inicia o servidor e avisa no terminal
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando com sucesso em http://localhost:${PORT}`);
});