const express = require('express');     //carica la libreria express per rendere facile la creazione del server

const app = express();      //crea il server, chiamato "app"

//Quando qualcuno visita l'indirizzo "/", req è la richiesta dell'utente, res è la risposta mandata indietro
app.get('/', (req, res) => {
    res.send('Benvenuto!');
})

//Accende il server e lo mette in ascolto sulla porta 3000
app.listen(3000, () => {
    console.log('Server avviato su http://localhost:3000');
})