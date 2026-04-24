const express = require('express');
const router = express.Router();

const db = require('../database')

router.post('/', (req, res) => {
    try {
        const { nome, cpf, email } = req.body;
        if (!nome || !cpf || !email) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }

        const stmt = db.prepare(
            'INSERT INTO usuarios (nome, cpf, email) VALUES (?, ?, ?)'
        );

        const resultado = stmt.run(nome, cpf, email);
        res.status(201).json({
            mensagem: 'Usuario criado!',
            id: resultado.lastInsertRowid
        });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao criar usuario' });
    }
})


router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { nome, cpf, email } = req.body;

        if (!nome || !cpf || !email) {
            return res.status(400).json({ erro: 'Dados incompletos' });
        }

        const stmt = db.prepare(
            'UPDATE usuarios SET nome = ?, cpf = ?, email = ? WHERE id = ?'
        );

        const resultado = stmt.run(nome, cpf, email, id);

        if (resultado.changes === 0) {
            return res.status(404).json({ erro: 'Usuario não encontrado' });
        }
        res.json({ mensagem: 'Usuario atualizado com sucesso!' });
    } catch (erro) {
    res.status(500).json({ erro: 'Erro ao atualizar usuario' });
    }
});

router.get('/buscar', (req, res) => {
    try {
        const { cpf } = req.query;
        const stmt = db.prepare('SELECT * FROM usuarios WHERE cpf = ?');
        const usuarios = stmt.all(cpf); 

        if (!usuarios) {
            return res.status(400).json({ erro: 'Usuario não encontrado' });
        }

        res.json(usuarios);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar Usuario' });
    }
});

router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const stmt = db.prepare('DELETE FROM usuarios WHERE id = ?');
        const resultado = stmt.run(id);

        if (resultado.changes === 0) {
            return res.status(404).json({ erro: 'Usuario não encontrado' });
        }

        res.json({ mensagem: 'Usuario deletado com sucesso!' });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao deletar Usuario' });
    }
});

module.exports = router;