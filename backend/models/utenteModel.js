const pool = require('../config/db');       //prende il collegamento al database

//cerca un utente attivo per email o telefono
async function trovaUtente(identificativo){

    //estraggo le righe dal database, i ? indicano dei posti vuoti, che vengono riempiti in ordine con i valori tra [ ]
    const righe = await pool.query(
        'SELECT id, nome, ruolo, password_hash FROM utente WHERE (email = ? OR telefono = ?) AND attivo = 1', 
        [identificativo, identificativo]
    );

    return righe[0];        //prima riga trovata, se ci sono 0 righe vale "undefined"
}

module.exports = { trovaUtente };       //rende la funzione disponibile agli altri file