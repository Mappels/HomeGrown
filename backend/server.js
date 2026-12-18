const express = require('express');     //carica la libreria express per rendere facile la creazione del server

const app = express();      //crea il server, chiamato "app"
app.use(express.json());        //i dati arrivano in formato JSON, questa riga li trasforma in un oggetto JavaScript (lo troviamo dentro req.body)

//Quando qualcuno visita l'indirizzo "/", req è la richiesta dell'utente, res è la risposta mandata indietro
app.get('/', (req, res) => {
    res.send('Benvenuto!');
});

//Eseguita quando qualcuno manda dei dati all'indirizzo "/api/login" (usato per il login)
app.post('/api/login', (req, res) => {
    console.log('Dati ricevuti: ', req.body);
    res.send('Ho ricevuto i tuoi dati');        //manda la risposta a chi ha fatto la richiesta (il browser o curl)
});

//Accende il server e lo mette in ascolto sulla porta 3000
app.listen(3000, () => {
    console.log('Server avviato su http://localhost:3000');
});