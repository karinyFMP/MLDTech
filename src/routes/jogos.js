const express = require('express');
const router = express.Router();

const db = require('../database')

router.post('/', (req, res) => {
    try {
        const { titulo, preco, id_produtora } = req.body;
        if (!titulo || !preco || !id_produtora) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }

        const stmt = db.prepare(
            'INSERT INTO jogos (titulo, preco, id_produtora) VALUES (?, ?, ?)'
        );

        const resultado = stmt.run(titulo, preco, id_produtora);
        res.status(201).json({
            mensagem: 'Jogo criado!',
            id: resultado.lastInsertRowid
        });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao criar jogo' });
    }
});

router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, preco, id_produtora } = req.body;

        if (!titulo || !preco || !id_produtora) {
            return res.status(400).json({ erro: 'Dados incompletos' });
        }

        const stmt = db.prepare(
            'UPDATE jogos SET titulo = ?, preco = ?, id_produtora = ? WHERE id = ?'
        );

        const resultado = stmt.run(titulo, preco, id_produtora, id);

        if (resultado.changes === 0) {
            return res.status(404).json({ erro: 'Jogo não encontrado' });
        }
        res.json({ mensagem: 'Jogo atualizado com sucesso!' });
    } catch (erro) {
    res.status(500).json({ erro: 'Erro ao atualizar jogo' });
    }
});

router.get('/', (req, res) => {
    try {
        const stmt = db.prepare('SELECT * FROM jogos');
        const jogos = stmt.all(); 

        res.json({
            total: jogos.length,
            produtos: jogos
        });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar jogos' });
    }
});

router.get('/buscar', (req, res) => {
    try {
        const { preco } = req.query;
        const stmt = db.prepare('SELECT * FROM jogos WHERE preco < ?');
        const jogos = stmt.all(preco); 

        if (!jogos) {
            return res.status(400).json({ erro: 'Jogo não encontrado' });
        }

        res.json(jogos);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar jogos' });
    }
});

module.exports = router;