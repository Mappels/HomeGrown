const mariadb = require('mariadb');     //carica il pacchetto che fa parlare Node con il database

//crea il pool: un gruppo di collegamenti al database (massimo 5) da riusare a ogni richiesta, con i dati di accesso presi dal file .env
const pool = mariadb.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5
});

module.exports = pool;     //rende il collegamento disponibile agli altri file