# Glossario — Terminali, Shell, SSH e Git Worktrees

Termini in ordine tematico. I `[[wikilink]]` segnalano relazioni semantiche
tra voci — pronti per Obsidian quando il vault sarà aperto.

---

## Strato 1 — Emulatore

### terminale
Dispositivo hardware fisico degli anni '60–'80 (es. [[DEC VT100]], [[VT220]]): una tastiera
e uno schermo collegati via cavo a un mainframe. Non eseguiva programmi — si
limitava a inviare tasti e ricevere testo. Oggi sostituito dall'[[emulatore di terminale]].

### emulatore di terminale
Software che imita il comportamento del vecchio [[terminale]] hardware. Gestisce
tastiera, schermo e apre un [[PTY]] in cui lancia la [[shell]]. Interpreta le
[[sequenza di escape|sequenze di escape]] e disegna i pixel. Esempi: Terminal.app,
WezTerm, iTerm2, Warp. Non esegue comandi — passa solo byte.

### VT100
Terminale hardware DEC (1978) il cui protocollo di [[sequenza di escape|sequenze di escape]]
è diventato lo standard de facto. Gli [[emulatore di terminale|emulatori moderni]] ne
imitano il comportamento. Base dello standard [[ANSI]].

### PTY
*Pseudo-terminal* (o pseudo-tty). Coppia di canali virtuali che il kernel espone per
simulare il vecchio collegamento fisico tra [[terminale]] e mainframe. Composto da
[[PTY master]] e [[PTY slave]]. È il meccanismo che tiene insieme
[[emulatore di terminale]] e [[shell]]. Vedi anche: [[termios]].

### PTY master
Lato del [[PTY]] controllato dall'[[emulatore di terminale]]. L'emulatore vi scrive
i tasti premuti e vi legge l'output da disegnare. Su Linux: `/dev/ptmx`.
Contrapposto a [[PTY slave]].

### PTY slave
Lato del [[PTY]] visto dalla [[shell]] e dai processi figli. Appare identico a un
[[terminale]] hardware reale — i programmi non sanno che dall'altra parte c'è
software. Su Linux: [[/dev/pts/]]; su macOS: [[/dev/ttysN]].
Contrapposto a [[PTY master]].

### /dev/ptmx
Nodo speciale del kernel che rappresenta il [[PTY master]] su Linux.
L'[[emulatore di terminale]] lo apre per creare un nuovo [[PTY]].

### /dev/pts/
Directory Linux che contiene i nodi [[PTY slave]] (`/dev/pts/0`, `/dev/pts/1`, …).
Ogni finestra del terminale corrisponde a un nodo distinto. Su macOS si usa
invece [[/dev/ttysN]].

### /dev/ttysN
Percorso macOS per i [[PTY slave]] (`/dev/ttys000`, `/dev/ttys001`, …).
Equivalente di [[/dev/pts/]] su Linux. Scopri il tuo con `tty`.

### sequenza di escape
Sequenza di byte che un programma inserisce nel flusso di testo per impartire
istruzioni all'[[emulatore di terminale]] (colori, posizione cursore, pulizia
schermo) invece di stampare caratteri. Inizia sempre con [[ESC (0x1B)]].
Standardizzata da [[ANSI]]; la forma più comune è la [[CSI]].

### ANSI
Standard che definisce le [[sequenza di escape|sequenze di escape]] per terminali.
Estende il protocollo [[VT100]]. Spesso usato come sinonimo di "sequenze di escape
per colori". Vedi anche [[xterm-256color]] per l'estensione a 256 colori.

### CSI
*Control Sequence Introducer*. Forma più comune di [[sequenza di escape]]:
`ESC[` seguito da parametri e una lettera d'azione (es. `ESC[31m` = testo rosso,
`ESC[2J` = cancella schermo). Parte dello standard [[ANSI]].
Inizia con [[ESC (0x1B)]] seguito da `[`.

### ESC (0x1B)
Byte `0x1B` — il carattere Escape. Primo byte di ogni [[sequenza di escape]] e di
ogni [[CSI]]. Quando l'[[emulatore di terminale]] lo legge nel flusso, sa che ciò
che segue è un'istruzione, non testo da stampare.

### xterm-256color
Estensione dello standard [[ANSI]] con supporto a 256 colori e True Color (24-bit).
Dichiarata dall'[[emulatore di terminale]] tramite la variabile [[TERM]].
I programmi la leggono per sapere quali [[sequenza di escape|sequenze]] possono usare.

### $TERM
Variabile d'ambiente impostata dall'[[emulatore di terminale]] per dichiarare
quale standard supporta (es. `xterm-256color`). I programmi la leggono prima di
inviare [[sequenza di escape|sequenze di escape]]. Vedi [[xterm-256color]].

### SIGWINCH
Segnale POSIX inviato dal kernel alla [[shell]] e ai processi quando l'[[emulatore di terminale]]
ridimensiona la finestra. I programmi interattivi (vim, htop) lo intercettano per
ridisegnarsi. Transita attraverso il [[PTY]]. Vedi anche [[SIGINT]], [[SIGTSTP]].

### SIGINT
Segnale di interruzione. Il [[PTY]] lo genera quando riceve il byte `0x03`
(CTRL-C) dall'[[emulatore di terminale]], e lo manda al processo in foreground.
Vedi anche [[SIGWINCH]], [[SIGTSTP]], [[termios]].

### SIGTSTP
Segnale di sospensione. Il [[PTY]] lo genera dal byte `0x1A` (CTRL-Z) e lo manda
al processo in foreground, che passa in background. Vedi anche [[SIGINT]], [[SIGWINCH]].

### termios
Interfaccia [[POSIX]] che governa il comportamento del [[PTY]]: quali byte
generano segnali ([[SIGINT]], [[SIGTSTP]], [[SIGWINCH]]), come viene trattato
l'input. Definisce le due modalità operative: [[raw mode]] e [[cooked mode]].

### raw mode
Modalità [[termios]] in cui il [[PTY]] passa i byte grezzi direttamente al
programma senza elaborazione. Usata da editor interattivi (vim, htop) che
gestiscono da soli tasti speciali e segnali. Contrapposta a [[cooked mode]].

### cooked mode
Modalità [[termios]] predefinita: il [[PTY]] accumula l'input riga per riga,
gestisce backspace e genera [[SIGINT]] da CTRL-C prima di passare i dati alla
[[shell]]. Contrapposta a [[raw mode]].

---

## Strato 2 — Shell

### shell
Programma che interpreta i comandi dell'utente. Legge l'input dal [[PTY slave]],
trova i programmi sul filesystem e li avvia con [[fork()]] + [[exec()]]. Non
disegna nulla — manda testo all'[[emulatore di terminale]]. Standard: [[POSIX]].
Varianti: [[sh]], [[bash]], [[zsh]], [[fish]].

### sh
*Bourne Shell* (1979). La shell originale Unix, base dello standard [[POSIX]].
Il minimo comune denominatore: uno script `#!/bin/sh` gira su qualsiasi sistema
Unix-like. Antenato di [[bash]] e [[zsh]].

### bash
*Bourne Again Shell* (1989). Estende [[sh]] con array, history, completion.
Shell di default su Linux. Aggiunge funzionalità non [[POSIX]] (es. array
`arr=(…)`). Discendente di [[sh]], predecessore di [[zsh]].

### zsh
*Z Shell* (1990). Estende [[bash]] con completion intelligente, plugin (Oh My Zsh),
globbing avanzato. Shell di default su macOS dal 2019 (Catalina) per motivi di
licenza (MIT vs GPLv3 di bash). Discendente di [[sh]] via [[bash]].

### fish
*Friendly Interactive Shell* (2005). Sintassi diversa da [[sh]] — non [[POSIX]].
Autocompletion visuale out-of-the-box. Script fish non sono compatibili con
[[sh]]/[[bash]]/[[zsh]].

### POSIX
*Portable Operating System Interface* — standard IEEE che definisce l'interfaccia
comune dei sistemi Unix-like. Standardizza [[syscall]] ([[fork()]], [[exec()]],
[[wait()]]), sintassi di [[sh]], utilità CLI (`ls`, `grep`, `awk`), e l'interfaccia
[[termios]] del [[PTY]]. macOS è certificato POSIX; Linux è compatibile de facto;
Windows non lo è (da cui WSL).

### syscall
*System call* — chiamata di sistema. Istruzione che un programma manda al kernel
per operazioni privilegiate (creare processi, accedere a file, allocare memoria).
[[POSIX]] ne standardizza le interfacce: [[fork()]], [[exec()]], [[wait()]],
[[exit()]] funzionano identiche su macOS e Linux. Su macOS/ARM: istruzione
assembly `svc #0x80`; su x86-64: `syscall`.

### fork()
[[Syscall]] che crea una copia identica del processo chiamante (stesso codice,
variabili, file aperti, [[PTY]]). Il figlio eredita tutto. La [[shell]] usa
`fork()` come primo passo per lanciare un programma, seguito da [[exec()]].
La copia usa copy-on-write: i dati fisici non vengono duplicati finché non vengono modificati.

### exec()
[[Syscall]] che sostituisce il codice del processo corrente con un nuovo binario.
La [[shell]] chiama `exec()` nel processo figlio creato da [[fork()]] per
trasformarlo nel programma richiesto (es. `/bin/ls`). Il PID rimane lo stesso.

### wait()
[[Syscall]] con cui il processo padre (la [[shell]]) si mette in attesa che il
figlio (lanciato con [[fork()]] + [[exec()]]) termini. Quando il figlio chiama
[[exit()]], `wait()` si sblocca e la shell ridà il prompt.

### exit()
[[Syscall]] con cui un processo segnala la propria terminazione al kernel e al
processo padre. Il padre in [[wait()]] si sblocca. Il codice di uscita (0 = OK,
non-zero = errore) è accessibile con `$?` nella [[shell]].

---

## Strato 3 — Multiplexer

### multiplexer
Dispositivo (o software) che convoglia più segnali su un unico canale. Nel
contesto del terminale: [[tmux]] prende più [[shell]] (con i loro [[PTY]]
interni) e le trasmette attraverso un unico [[PTY]] esterno verso
l'[[emulatore di terminale]]. Termine originario delle telecomunicazioni.

### tmux
*Terminal Multiplexer*. Processo che si inserisce tra [[emulatore di terminale]]
e [[shell]]. Composto da [[tmux-server]] e [[tmux-client]]. Permette
[[sessione|sessioni]] persistenti che sopravvivono alla chiusura
dell'[[emulatore di terminale]] o alla perdita di una connessione SSH.

### tmux-server
Processo daemon avviato automaticamente al primo `tmux`. Gestisce
[[sessione|sessioni]], finestre e pannelli in memoria. Apre [[PTY]] interni e
ci lancia le [[shell]] dentro (come un mini-[[emulatore di terminale]]).
Sopravvive al [[detach]] del [[tmux-client]]. Vedi: `pgrep -l tmux`.

### tmux-client
Processo che si collega al [[tmux-server]], riceve l'output combinato e lo
trasmette al [[PTY]] esterno (l'[[emulatore di terminale]]). Quando fai
[[detach]], il client sparisce — il server continua. Al [[attach]] successivo,
un nuovo client si riconnette alla stessa [[sessione]].

### sessione
Unità persistente del [[tmux-server]]. Contiene finestre e pannelli con le
relative [[shell]]. Sopravvive al [[detach]] e alla chiusura
dell'[[emulatore di terminale]]. Identificata da un nome (`tmux new -s nome`).
Recuperabile con [[attach]].

### detach
Azione che disconnette il [[tmux-client]] dalla [[sessione]] senza terminarla.
Scorciatoia: `Ctrl-B D`. La [[sessione]] rimane viva nel [[tmux-server]].
Opposto di [[attach]].

### attach
Azione che riconnette un [[tmux-client]] a una [[sessione]] esistente nel
[[tmux-server]]: `tmux attach -t nome`. Permette di riprendere il lavoro
esattamente dove era stato lasciato dopo un [[detach]].
Opposto di [[detach]].

---

## macOS — Sicurezza e strumenti di sistema

### SIP
*System Integrity Protection*. Meccanismo di sicurezza macOS che impedisce
modifiche a file e processi di sistema anche con `sudo`. Blocca [[DTrace]],
rendendo inutilizzabile `execsnoop` per monitorare le [[syscall]].
Alternativa: [[eslogger]].

### DTrace
Framework di tracing dinamico per [[syscall]] e kernel. Su macOS è bloccato da
[[SIP]] — i probe come `proc:::exec-success` non funzionano. Alternativa
moderna su macOS 13+: [[eslogger]].

### TCC
*Transparency Consent Control*. Sistema di permessi macOS che regola l'accesso
a risorse sensibili (microfono, fotocamera, disco). [[eslogger]] richiede che
il terminale abbia il permesso [[Full Disk Access]] via TCC.

### Full Disk Access
Permesso [[TCC]] necessario a [[eslogger]] (e altri strumenti di sistema) per
creare un client EndpointSecurity. Da concedere in: Impostazioni di Sistema →
Privacy e sicurezza → Accesso completo al disco → aggiungi il tuo terminale.

### eslogger
Strumento macOS 13+ che usa il framework EndpointSecurity per monitorare
eventi di sistema (incluse [[exec()|chiamate exec()]]). Alternativa moderna a
[[DTrace]] / `execsnoop`, bloccato da [[SIP]]. Richiede `sudo` e
[[Full Disk Access]] via [[TCC]].
Uso: `sudo eslogger exec | jq '.process.executable.path'`
