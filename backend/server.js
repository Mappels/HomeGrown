require('dotenv').config();     //legge il file .env con i dati di accesso al database (deve stare per primo)

const express = require('express');     //carica la libreria express per rendere facile la creazione del server
const bcrypt = require('bcryptjs');     //carica la libreria per le password in hash

const { trovaUtente } = require('./models/utenteModel');        //prende la funzione che cerca un utente nel database

const app = express();      //crea il server, chiamato "app"
app.use(express.json());        //i dati arrivano in formato JSON, questa riga li trasforma in un oggetto JavaScript (lo troviamo dentro req.body)

//Quando qualcuno visita l'indirizzo "/", req è la richiesta dell'utente, res è la risposta mandata indietro
app.get('/', (req, res) => {
    res.send('Benvenuto!');
});

//Eseguita quando qualcuno manda dei dati all'indirizzo "/api/login" (usato per il login)
app.post('/api/login', async (req, res) => {
    const { identificativo, password} = req.body;       //prende i due valori dell'oggetto req.body, e li mette in due variabili

    //Se manca l'identificativo o la password, risponde con il codice 400 (mancano dei dati) e un messaggio di errore
    if(!identificativo || !password){
        return res.status(400).json({ errore: 'Inserisci email o telefono e password.' });
    }

    const utente = await trovaUtente(identificativo);       //cerca nel database l'utente con quell'email o quel telefono

    //caso in cui vengono trovate 0 righe
    if (!utente) {
        return res.status(401).json({ errore: 'Credenziali non valide.' });
    }

    const passwordGiusta = await bcrypt.compare(password, utente.password_hash);        //controlla la password senza bloccare il server, await dice "aspetta il risultato prima di andare avanti"

    //se la password non è giusta, risponde con il codice 401 (credenziali sbagliate) e un messaggio di errore
    if(!passwordGiusta){
       return res.status(401).json({ errore: 'Credenziali non valide.' }); 
    }

    res.json({ messaggio: 'Login riuscito', nome: utente.nome, ruolo: utente.ruolo });      //login riuscito: manda nome e ruolo dell'utente, mai l'hash della password
});

//Accende il server e lo mette in ascolto sulla porta 3000
app.listen(3000, () => {
    console.log('Server avviato su http://localhost:3000');
});