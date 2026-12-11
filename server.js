
const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Bem-vindo à Lumière Home Scents!');
});

app.listen(PORT, () => {
    console.log(`Lumière rodando em http://localhost:${PORT}`);
});
