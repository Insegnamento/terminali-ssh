# Mission: Terminali, Shell, SSH e Git Worktrees

## Why

Lavoro ogni giorno con Claude Code su progetti open source personali. Uso il
terminale meccanicamente — so fare i comandi base, ma non ho il modello mentale
di cosa fa ogni strato (emulatore, shell, multiplexer) né di come funziona SSH
a basso livello.

L'obiettivo concreto è arrivare a usare **git worktrees** con piena
consapevolezza, e poi automatizzare il workflow con **Treehouse** e
**First-Mate** (di kunchenguid). Voglio arrivarci per gradi e farlo
correttamente — non copiare comandi senza capirli.

Ho fatto un corso di circa due mesi su reti e sicurezza (percorso CCNA), quindi
ho una base limitata di TCP/IP. Può essere un ponte utile, ma va tastato caso
per caso — non dare per scontato che i concetti di rete siano consolidati.

## Success looks like

- Distinguere a colpo d'occhio emulatore, shell e multiplexer — sapere perché
  scelgo WezTerm, zsh e tmux e cosa fa ognuno
- Capire SSH come protocollo (handshake, autenticazione, PTY remoto) usando
  come ponte i concetti TCP/IP già acquisiti
- Usare git worktrees con piena comprensione: cosa sono, quando servono,
  come si differenziano dai branch normali
- Integrare Treehouse e First-Mate nel workflow quotidiano con Claude Code
  su progetti open source — sapendo cosa automatizzano e perché
- Configurare zsh e tmux con consapevolezza, non copiando dotfile a caso

## Constraints

- Parte da zero sul modello mentale terminale/shell (uso meccanico)
- Vuole procedere per gradi: prima la mappa generale, poi i dettagli
- macOS come piattaforma principale, Claude Code come ambiente di lavoro
- Treehouse e First-Mate sono l'obiettivo pratico a medio termine —
  le lezioni devono costruire verso quello, non diventare astratte
- Base di rete limitata (corso ~2 mesi, CCNA): tastare il terreno prima
  di usare concetti di rete come analogia, non darli per scontati

## Out of scope

- Hardening SSH lato server (fail2ban, port knocking, ecc.)
- Fish shell (focus su zsh)
- Zellij (focus su tmux)
- Configurazione avanzata di server Linux (non è il tema)
