const express = require('express');

const bibliotecaRoutes = require('./src/routes/bibliotecas');
const jogosRoutes = require('./src/routes/jogos');
const produtorasRoutes = require('./src/routes/produtoras');
const usuariosRoutes = require('./src/routes/usuarios');

const app = express();
const PORT = 3000

app.use(express.json());

app.use('/bibliotecas', bibliotecaRoutes);
app.use('/jogos', jogosRoutes);
app.use('/produtoras', produtorasRoutes);
app.use('/usuarios', usuariosRoutes);

app.get('/', (req, res) => {
    res.json({ mensagem: 'API funcionando!' });
});

app.listen(PORT, () => {
    console.log(`Servidor em http://localhost:${PORT}`);
});