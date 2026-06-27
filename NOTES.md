# Note di insegnamento

## Profilo dello studente

- Usa Claude Code ogni giorno su progetti open source personali
- Usa il terminale meccanicamente (cd, ls, git) ma senza modello mentale chiaro
- Ha fatto un corso di circa due mesi su reti e sicurezza (percorso CCNA):
  ha una base ma è limitata — NON dare per scontato nessun concetto di rete
- macOS come piattaforma principale

## Obiettivo pratico finale

git worktrees → automatizzare con **Treehouse** + **First-Mate** (kunchenguid).
Vuole arrivarci per gradi. Le lezioni devono costruire verso questo obiettivo
concreto — non restare astratte.

## Come insegnare

- Partire sempre dalla mappa prima dei dettagli
- Non assumere familiarità con TTY/PTY/emulatore — sono concetti nebulosi
- Non assumere che i concetti di rete siano acquisiti: tastare sempre il
  terreno con una domanda prima di usarli come analogia
- Connettere ogni concetto al workflow reale con Claude Code e git

## Sequenza lezioni suggerita

1. ✅ La mappa: emulatore / shell / multiplexer
2. zsh — configurazione consapevole (.zshrc, plugin, prompt)
3. tmux — sessioni persistenti, workflow con Claude Code
4. SSH — handshake e autenticazione (ponte TCP/IP → SSH)
5. git worktrees — cosa sono, quando usarli, workflow
6. Treehouse + First-Mate — automazione del workflow

## Componenti assets disponibili

### platform-tabs (assets/platform-tabs.js + assets/style.css)

Usalo ogni volta che un comando da terminale diverge tra piattaforme.
Ricorda la scelta dell'utente via sessionStorage per tutta la sessione.

Quando usarlo: sezioni "prova dal terminale" con comandi che differiscono
tra macOS, Linux, Windows. Non usarlo se il comando è identico su tutte
le piattaforme.

Struttura HTML:
```html
<div class="platform-tabs">
  <div class="platform-tab-bar">
    <button class="platform-tab-btn" data-platform="macos">macOS</button>
    <button class="platform-tab-btn" data-platform="linux">Linux</button>
    <button class="platform-tab-btn" data-platform="windows">Windows</button>
  </div>
  <div class="platform-tab-panel" data-platform="macos">
    <pre><code>...</code></pre>
  </div>
  <div class="platform-tab-panel" data-platform="linux">
    <pre><code>...</code></pre>
  </div>
  <div class="platform-tab-panel" data-platform="windows">
    <pre><code>...</code></pre>
  </div>
</div>
```

Script da includere in fondo alla lezione:
```html
<script src="../assets/platform-tabs.js"></script>
```

Casi noti dove i comandi divergono:
- PTY: macOS usa /dev/ttysN, Linux usa /dev/pts/N
- printf e cat -v: identici su macOS e Linux, diversi su Windows (PowerShell)
- eslogger: richiede macOS 13+ E Full Disk Access per il terminale (SIP blocca execsnoop)

### copy-commands (assets/copy-commands.js + assets/style.css)

Aggiunge automaticamente copy button per riga a TUTTI i `<pre><code>` della pagina.
Non serve markup speciale — basta includere lo script prima di platform-tabs.js:
```html
<script src="../assets/copy-commands.js"></script>
```
Linee `#` → stile commento. Linee vuote → spazio. Resto → riga con copy button su hover.

### quiz reset (assets/quiz.js)

Automatico: dopo aver risposto appare "Ricomincia" che azzera e nasconde il feedback.

## Regola diagrammi

Diagrammi relazionali (flussi dati, architetture, flowchart) → SVG inline, NON ASCII.
Usa `<svg class="diagram-svg" viewBox="..." xmlns="http://www.w3.org/2000/svg">`.

Colori standard:
- Emulatore: fill=#eff6ff stroke=#2563eb
- Shell/processi: fill=#f0fdf4 stroke=#16a34a
- Kernel/sistema: fill=#f0ede8 stroke=#e0dcd4
- tmux/daemon: fill=#fff7ed stroke=#d97706
- Frecce principali: stroke=#2563eb; interne: stroke=#999

Arrow marker (ID unico per SVG):
```xml
<marker id="a-NOME" viewBox="0 0 10 10" refX="9" refY="5"
        markerWidth="9" markerHeight="9" orient="auto" markerUnits="userSpaceOnUse">
  <path d="M0,1 L9,5 L0,9 Z" fill="#2563eb"/>
</marker>
```

Possono restare ASCII: alberi di testo, strutture directory, output di comandi.
