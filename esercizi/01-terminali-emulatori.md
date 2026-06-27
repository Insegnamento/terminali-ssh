# Esercizi — Modulo 01: Terminali ed Emulatori

---

## Esercizio 1 — Riconosci il tuo PTY

**Obiettivo**: capire quale PTY slave stai usando e cosa ci è connesso.

**Comandi**:
```bash
tty
ps aux | grep $(tty | sed 's|/dev/||')
```

**Domande**:
1. Qual è il path del tuo PTY slave?
2. Quanti processi sono collegati a quel TTY?
3. Apri un secondo tab nel terminale ed esegui `tty` — è lo stesso PTY o uno diverso?

<details>
<summary>Soluzione</summary>

`tty` restituisce qualcosa tipo `/dev/ttys004`. Ogni tab/finestra ha il suo PTY separato — quindi il secondo tab mostrerà un numero diverso (es. `/dev/ttys005`).

`ps aux | grep ttys004` mostra tutti i processi agganciati a quel PTY: la shell, e i comandi che stai eseguendo.

</details>

---

## Esercizio 2 — Osserva SIGWINCH in azione

**Obiettivo**: vedere il segnale SIGWINCH quando ridimensioni la finestra.

**Procedura**:
```bash
# Lancia un processo che stampa ogni segnale ricevuto
python3 -c "
import signal, time
def handler(sig, frame):
    import os
    rows, cols = os.get_terminal_size()
    print(f'SIGWINCH ricevuto! Nuovo size: {cols}x{rows}')
signal.signal(signal.SIGWINCH, handler)
print('Ridimensiona la finestra...')
while True:
    time.sleep(1)
"
```

**Esegui il codice, poi ridimensiona la finestra del terminale.**

**Domande**:
1. Quante volte viene emesso SIGWINCH mentre trascini il bordo della finestra?
2. Cosa succede se esegui questo stesso script via `ssh`? (prova su localhost: `ssh localhost`)

<details>
<summary>Soluzione</summary>

SIGWINCH viene emesso ad ogni cambiamento di dimensione — se trascini lentamente potresti vederne decine. Via SSH funziona allo stesso modo: WezTerm manda il `window-change` al server che invia SIGWINCH al processo remoto.

</details>

---

## Esercizio 3 — Sequenze di escape ANSI

**Obiettivo**: capire come il terminale interpreta i colori e il posizionamento del cursore.

**Comandi**:
```bash
# Stampa testo colorato manualmente con sequenze ANSI
printf '\033[31mRosso\033[0m \033[32mVerde\033[0m \033[34mBlu\033[0m\n'

# Sposta il cursore e scrivi
printf '\033[10;5H*** SONO QUI ***\n'   # riga 10, colonna 5

# Pulisci lo schermo
printf '\033[2J\033[H'
```

**Domande**:
1. Cosa significa `\033`?
2. Cosa fa `\033[0m`?
3. Apri `cat -v` e fai pipe di `ls --color`: cosa vedi al posto dei colori?

<details>
<summary>Soluzione</summary>

`\033` è il carattere ESC (ASCII 27, 0x1B) — tutte le sequenze ANSI iniziano con ESC seguito da `[`.

`\033[0m` è il reset: torna alle impostazioni di default (colore, grassetto, ecc.).

`ls --color | cat -v` mostra le sequenze grezze tipo `^[[32m` — il `^[` è il carattere ESC visualizzato in modo leggibile.

</details>

---

## Esercizio 4 — PTY via SSH

**Obiettivo**: vedere la differenza tra connessione SSH con e senza PTY.

> Prerequisito: SSH abilitato su localhost (`sudo systemsetup -setremotelogin on` su macOS).

```bash
# Con PTY (default) — la shell è interattiva
ssh localhost

# Senza PTY (flag -T) — solo pipe di dati
ssh -T localhost

# Dentro la sessione senza PTY, prova:
vim    # cosa succede?
htop   # cosa succede?
```

**Domande**:
1. Perché `vim` e `htop` non funzionano senza PTY?
2. Quando è utile `-T` (senza PTY)?

<details>
<summary>Soluzione</summary>

Senza PTY non c'è line discipline, non ci sono dimensioni della finestra, e molti programmi interattivi controllano `isatty()` prima di avviarsi — se non c'è un TTY, rifiutano di partire o si comportano in modo anomalo.

`-T` è utile per eseguire comandi non interattivi via SSH (es. `ssh -T server 'cat file.log'`) o per connessioni che trasferiscono dati binari (dove il PTY potrebbe alterare i byte).

</details>

---

## Esercizio 5 — Confronta Terminal.app e WezTerm

**Obiettivo**: misurare la differenza di rendering.

```bash
# Test di rendering intensivo — scarica e lancia
curl -L https://raw.githubusercontent.com/sindresorhus/speed-test/main/index.js 2>/dev/null || true

# Alternativa: genera output colorato pesante
python3 -c "
import time
for i in range(1000):
    print(f'\033[{31 + i%7}m{'█' * 80}\033[0m')
" | pv -L 1M   # richiede: brew install pv
```

Esegui lo stesso comando in Terminal.app e in WezTerm e osserva la fluidità.

**Domande**:
1. Noti differenze nel rendering?
2. Perché WezTerm usa la GPU per disegnare il testo?

<details>
<summary>Soluzione</summary>

WezTerm delega il rendering a WebGPU: ogni carattere è un glifo renderizzato sulla scheda video, con antialiasing e supporto nativo alle ligature. Terminal.app usa CoreText via CPU, che è più lento su output denso.

La GPU è vantaggiosa perché il rendering del testo è un'operazione altamente parallelizzabile (ogni cella della griglia è indipendente dalle altre).

</details>
