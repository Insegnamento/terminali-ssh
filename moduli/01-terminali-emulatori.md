# Modulo 01 — Terminali ed Emulatori

## 1. Il terminale fisico: da dove viene tutto

Negli anni '60-'70 un "terminale" era un dispositivo fisico: tastiera + schermo (o carta stampante), collegato via cavo seriale a un mainframe. Il mainframe girava i programmi, il terminale mostrava solo input/output.

```
[Terminale fisico] ──── cavo seriale ────► [Mainframe]
  tastiera + schermo                         CPU, RAM, disco
```

Ogni terminale fisico aveva caratteristiche diverse (velocità, set di caratteri, sequenze di controllo). Per astrarre queste differenze nasce il concetto di **TTY**.

---

## 2. TTY — TeleTYpewriter

**TTY** è l'astrazione kernel di un terminale. Originariamente indicava la telescrivente (teletypewriter), poi è diventato il nome generico nel kernel Unix per qualsiasi dispositivo terminale.

Nel kernel Linux/macOS ogni TTY è un file in `/dev/`:

```bash
ls /dev/tty*
# /dev/tty   /dev/tty1   /dev/tty2  ...
```

Il TTY gestisce:
- **line discipline**: buffering dell'input riga per riga, eco dei caratteri digitati
- **segnali**: Ctrl+C → SIGINT, Ctrl+Z → SIGTSTP, Ctrl+\ → SIGQUIT
- **dimensioni**: righe × colonne della finestra

---

## 3. PTY — Pseudo-TTY

Il problema: come fai a usare un terminale *grafico* (una finestra) o una connessione *di rete* (SSH) con programmi che si aspettano un TTY fisico?

Risposta: il **PTY (Pseudo-TTY)**, un paio di file descriptor che simulano un terminale fisico nel software.

```
┌─────────────────────────────────────────┐
│  PTY                                    │
│                                         │
│  master (ptm)  ◄──────►  slave (pts)   │
│  lato app                lato shell     │
│  (WezTerm, SSH)          (bash, vim)    │
└─────────────────────────────────────────┘
```

- Il **master** è controllato dall'emulatore (WezTerm) o da SSH
- Lo **slave** è il "terminale" che vede la shell — per bash è identico a un TTY fisico
- Tutto ciò che scrivi nel master appare nel slave e viceversa

Verifica in tempo reale:

```bash
tty
# /dev/ttys003  ← il tuo PTY slave corrente
```

---

## 4. Emulatori moderni: Terminal.app vs WezTerm

Un emulatore di terminale è un programma che:
1. Apre un PTY (lato master)
2. Lancia una shell connessa al lato slave
3. Interpreta le **sequenze di escape ANSI** per disegnare colori, spostare il cursore, ecc.
4. Manda i tasti premuti nel master

```
[WezTerm]
    │  cattura keypress
    ▼
  PTY master
    │  scrive byte
    ▼
  PTY slave
    │
    ▼
  bash ──► output con sequenze ANSI ──► PTY slave ──► PTY master ──► WezTerm disegna
```

### Differenze pratiche

| Caratteristica | Terminal.app | WezTerm |
|---|---|---|
| Rendering | CPU | GPU (WebGPU) |
| Configurazione | GUI / file `.terminal` | Lua (`wezterm.lua`) |
| SSH nativo | No | Sì (ssh_domains) |
| Multiplexer integrato | No | Sì |
| Ligature font | No | Sì |
| Multipiattaforma | Solo macOS | macOS, Linux, Windows |
| Protocollo immagini | No | iTerm2 + Kitty |

---

## 5. Come il terminale interagisce con SSH

Quando esegui `ssh user@server` dentro WezTerm:

```
[WezTerm]
    │
    ▼
  PTY locale (master)
    │
    ▼
  processo ssh ──── TCP cifrato (AES-256) ────► sshd sul server
                                                      │
                                                   PTY remoto (slave)
                                                      │
                                                    bash remoto
```

SSH negozia all'apertura della connessione un **PTY remoto** (`pty-req` nel protocollo SSH). Trasmette anche:
- tipo di terminale (`TERM=xterm-256color`)
- dimensioni iniziali (righe × colonne)

---

## 6. SIGWINCH e SIGINT via PTY

### SIGWINCH — Window Change
Quando ridimensioni la finestra di WezTerm durante una sessione SSH:

1. WezTerm rileva il nuovo size (es. 120×40)
2. Invia al server un messaggio SSH `window-change`
3. sshd aggiorna le dimensioni del PTY remoto
4. Il kernel invia **SIGWINCH** alla shell (e ai processi figli)
5. `vim`, `htop`, ecc. ricevono SIGWINCH e si ridisegnano

```bash
# puoi simularlo manualmente:
kill -SIGWINCH $$   # $$ = PID della shell corrente
```

### SIGINT — Interrupt
Quando premi Ctrl+C:

1. WezTerm scrive il byte `0x03` nel PTY master
2. La **line discipline** del PTY lo intercetta
3. Invia **SIGINT** al process group in foreground
4. Il processo riceve SIGINT e (di default) termina

Questo vale sia in locale che via SSH — il percorso è più lungo ma il meccanismo è identico.

---

## Riepilogo

```
Terminale fisico (anni '60)
    └─► TTY (astrazione kernel)
            └─► PTY (TTY software, per GUI e SSH)
                    └─► Emulatore (WezTerm, Terminal.app)
                    └─► SSH (usa PTY remoto sul server)
```
