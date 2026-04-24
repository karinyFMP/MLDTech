const Database = require('better-sqlite3');

const db = new Database('produtos.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS produtoras (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,    
    cnpj TEXT UNIQUE NOT NULL,
    website TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS jogos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,    
    preco REAL NOT NULL,
    id_produtora INTEGER NOT NULL,
    FOREIGN KEY(id_produtora) REFERENCES produtoras(id)
    );

    CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,    
    cpf TEXT UNIQUE NOT NULL,
    email TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bibliotecas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER NOT NULL,    
    id_jogo INTEGER NOT NULL,
    horas_jogadas INTEGER NOT NULL,
    FOREIGN KEY(id_usuario) REFERENCES usuarios(id),
    FOREIGN KEY(id_jogo) REFERENCES jogos(id)
    );
`);

console.log('Banco de dados conectado!');

module.exports = db;