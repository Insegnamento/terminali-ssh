---
date: 2026-06-27
lesson: 0003-tmux-sessioni
topic: tmux — sessioni persistenti e modello mentale
---

# tmux — Sessioni persistenti

## Cosa è stato insegnato

- Il problema che tmux risolve: separare la sessione (processi) dalla finestra grafica (WezTerm)
- Gerarchia: server tmux → sessione → finestra → pannello
- Il server tmux è un daemon che parte alla prima invocazione e rimane vivo
- Comandi base: `tmux new -s nome`, `tmux ls`, `tmux attach -t nome`
- Shortcut fondamentali: prefix `Ctrl+b` → `d` (detach), `c` (nuova finestra), `"` / `%` (split pannello)
- Workflow con Claude Code: una sessione per progetto, due pannelli (claude + shell libera)

## Insight chiave

La distinzione critica è detach vs chiudere: `Ctrl+b d` lascia i processi vivi nel server tmux,
chiudere WezTerm senza tmux li uccide. Una volta capito questo, tmux diventa una rete di sicurezza
piuttosto che un'aggiunta di complessità.

Il server tmux non è qualcosa che avvii esplicitamente — parte da solo alla prima invocazione di
`tmux` e rimane attivo. Questo spiega perché `tmux ls` funziona anche senza aver aperto una finestra tmux.

## Zona prossimale stimata per la prossima lezione

Le sessioni tmux sono comprensibili e praticabili.
Prossimo passo: SSH — handshake, autenticazione, PTY remoto.
Il ponte naturale: tmux + SSH si combinano per rendere le connessioni remote persistenti
(sessione tmux sul server → sopravvive ai drop di rete).
