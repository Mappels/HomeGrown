const express = require('express');     //carica la libreria express per rendere facile la creazione del server
const bcrypt = require('bcryptjs');

//utente di prova con identificativo e passwordHash di prova
const utenteProva = {
    identificativo: 'mario@test.it',
    passwordHash: '$2b$10$L5GZCS5iMhxFfeuaNc/rFOFiOqA1M0gTHa7t2rpWh60corqQOOyay'
}

const app = express();      //crea il server, chiamato "app"
app.use(express.json());        //i dati arrivano in formato JSON, questa riga li trasforma in un oggetto JavaScript (lo troviamo dentro req.body)

//Quando qualcuno visita l'indirizzo "/", req è la richiesta dell'utente, res è la risposta mandata indietro
app.get('/', (req, res) => {
    res.send('Benvenuto!');
});

//Eseguita quando qualcuno manda dei dati all'indirizzo "/api/login" (usato per il login)
app.post('/api/login', async (req, res) => {
    const { identificativo, password} = req.body;       //prende i due calori dell'oggetto req.body, e li mette in due variabili

    //Se manca l'identificativo o la password, risponde con il codice 400 (mancano dei dati) e un messaggio di errore
    if(!identificativo || !password){
        return res.status(400).json({ errore: 'Inserisci email o telefono e password.' });
    }

    const passwordGiusta = await bcrypt.compare(password, utenteProva.passwordHash);        //controlla la password senza bloccare il server, await dice "aspetta il risultato prima di anadare avanti"

    //se l'identificativo non corrisponde e la password non è giusta, risponde con il codice 401 (credenziali sbagliate) e u nmessaggio di errore
    if(identificativo !== utenteProva.identificativo || !passwordGiusta){
       return res.status(401).json({ errore: 'Credenziali non valide.' }); 
    }

    res.json({ messaggio: 'Login riuscito' });
});

//Accende il server e lo mette in ascolto sulla porta 3000
app.listen(3000, () => {
    console.log('Server avviato su http://localhost:3000');
});