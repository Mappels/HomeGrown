# Comandi Git per HomeGrown

Regola di base: su `main` non si lavora mai direttamente. Ogni lavoro ha il suo ramo, che entra in `main` con una Pull Request.

I comandi sono uguali su Mac (Terminale) e su Windows (Git Bash).

## 1. Iniziare un lavoro nuovo

```bash
git switch main
git pull
npm install
git switch -c nome-del-lavoro
```

Il nome del ramo è minuscolo, senza spazi, con i trattini: `login-hash`, `pagina-prodotti`.

## 2. Mentre si lavora

Ogni volta che un pezzo funziona:

```bash
git add .
git commit -m "cosa ho fatto"
```

## 3. Finito il lavoro: caricarlo su GitHub

Prima si portano nel ramo le novità di `main`:

```bash
git pull origin main
```

Poi si carica il ramo:

```bash
git push -u origin nome-del-lavoro
```

Se il ramo era già su GitHub e il push viene rifiutato:

```bash
git push --force-with-lease
```

Questo comando si usa solo sul proprio ramo, mai su `main`.

## 4. Su GitHub

1. **Compare & pull request**
2. **Create pull request**
3. **Merge pull request**, poi **Confirm merge**
4. **Delete branch**

## 5. Dopo il merge

```bash
git switch main
git pull
git branch -d nome-del-lavoro
git fetch --prune
```

Se Git risponde "not fully merged", non cancellare il ramo: contiene qualcosa che non è ancora in `main`.

Poi si ricomincia dal punto 1.

## Se c'è un conflitto

Succede al punto 3, dopo `git pull origin main`. Nei file indicati da Git compare questo:

```
<<<<<<< HEAD
una versione
=======
l'altra versione
>>>>>>> ...
```

1. Tenere il codice giusto (una versione, l'altra o tutte e due).
2. Cancellare le righe `<<<<<<<`, `=======` e `>>>>>>>`.
3. Salvare il file e continuare:

```bash
git add .
git rebase --continue
```

Se si apre un editor nel terminale con il messaggio del commit, scrivere `:wq` e premere Invio.

Per annullare tutto e tornare a prima del pull:

```bash
git rebase --abort
```

## Comandi per controllare

| Comando | Cosa mostra |
|---|---|
| `git status` | su che ramo sono e cosa non è ancora salvato |
| `git branch` | i rami sul computer (l'asterisco è quello attuale) |
| `git log --oneline -10` | gli ultimi 10 commit |

## Problemi comuni

| Problema | Soluzione |
|---|---|
| Ho iniziato a lavorare su `main` senza fare commit | `git switch -c nome-del-lavoro`: le modifiche vengono con te |
| `git pull` non parte perché ci sono modifiche non salvate | prima `git add .` e `git commit -m "..."`, poi `git pull` |
| `Cannot find module ...` quando avvio il server | `npm install` |

## Da fare una volta sola su ogni computer

```bash
git config --global pull.rebase true
```

Solo su Mac:

```bash
git config --global core.autocrlf input
```

Solo su Windows:

```bash
git config --global core.autocrlf true
```
