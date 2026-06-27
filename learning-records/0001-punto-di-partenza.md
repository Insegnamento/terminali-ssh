# Punto di partenza e contesto dichiarato

Lo studente lavora ogni giorno con Claude Code su progetti open source personali.
Usa il terminale in modo meccanico (cd, ls, git) ma senza un modello mentale
chiaro dei livelli sottostanti — emulatore, shell e multiplexer sono concetti
nebulosi.

Ha fatto un corso di circa due mesi su reti e sicurezza (percorso CCNA). La base
esiste ma è limitata e non consolidata — NON usare concetti di rete come ponti
senza prima verificare che siano chiari. Tastare sempre il terreno con una
domanda prima di appoggiarsi a quella conoscenza.

**Obiettivo pratico a medio termine:** usare git worktrees con piena
consapevolezza, poi automatizzare il workflow con Treehouse e First-Mate
(di kunchenguid). Vuole costruire verso quello per gradi.

**Implicazioni:**
- Non assumere conoscenza di TTY/PTY/emulatore
- Non re-insegnare TCP/IP, ma usarlo come analogia quando si introduce SSH
- Connettere ogni lezione al workflow reale con Claude Code e git
- La sequenza logica è: mappa → zsh → tmux → SSH → git worktrees → automazione
