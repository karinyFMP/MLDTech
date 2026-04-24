const express = require('express');
const router = express.Router();

const db = require('../database')

router.post('/', (req, res) => {
    try {
        const { id_usuario, id_jogo, horas_jogadas } = req.body;
        if (!id_usuario || !id_jogo || !horas_jogadas) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }

        const stmt = db.prepare(
            'INSERT INTO bibliotecas (id_usuario, id_jogo, horas_jogadas) VALUES (?, ?, ?)'
        );

        const resultado = stmt.run(id_usuario, id_jogo, horas_jogadas);
        res.status(201).json({
            mensagem: 'biblioteca criada!',
            id: resultado.lastInsertRowid
        });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao criar biblioteca' });
    }
})


router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;

        const { id_usuario, id_jogo, horas_jogadas } = req.body;

        if (!id_usuario || !id_jogo || !horas_jogadas) {
            return res.status(400).json({ erro: 'Dados incompletos' });
        }

        const stmt = db.prepare(
            'UPDATE bibliotecas SET id_usuario = ?, id_jogo = ?, horas_jogadas = ? WHERE id = ?'
        );

        const resultado = stmt.run(id_usuario, id_jogo, horas_jogadas, id);

        if (resultado.changes === 0) {
            return res.status(404).json({ erro: 'biblioteca não encontrado' });
        }
        res.json({ mensagem: 'biblioteca atualizado com sucesso!' });
    } catch (erro) {
    res.status(500).json({ erro: 'Erro ao atualizar biblioteca' });
    }
});

router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const stmt = db.prepare('SELECT MAX(horas_jogadas) FROM biblioteca');
        const biblioteca = stmt.all(); 

        if (!biblioteca) {
            return res.status(400).json({ erro: 'biblioteca não encontrado' });
        }

        res.json(biblioteca);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar biblioteca' });
    }
});

module.exports = router;