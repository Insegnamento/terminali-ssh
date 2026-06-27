---
date: 2026-06-27
lesson: 0002b-zsh-pratica
topic: zsh prompt e sistema di completion
---

# zsh — Prompt e completion

## Cosa è stato insegnato

- PROMPT è una variabile zsh che si può modificare live nella sessione corrente
- Sequenze %: %n (user), %m (host), %~ (dir con ~), %d (dir completa), %# ($/# ), %? (exit code)
- Colori: %F{color}...%f — struttura aperta/chiusa come tag HTML
- Grassetto: %B...%b; sottolineato: %U...%u
- Workflow: sperimentare live → poi scrivere in .zshrc → source ~/.zshrc
- La completion non è attiva di default: va inizializzata con autoload -Uz compinit && compinit
- zstyle ':completion:*' menu select — navigazione con frecce nel menu Tab

## Insight chiave

La variabile PROMPT può essere assegnata nella sessione corrente con effetto immediato —
senza editare file, senza source, senza riaprire il terminale. Questo rende la
sperimentazione sicura e rapida.

La completion di zsh è un sistema separato, non un'estensione della shell base:
va caricata (autoload) e inizializzata (compinit). Senza quella riga, Tab funziona
ma con comportamento ridotto (file-only, no flag dei comandi).

## Zona prossimale stimata per la prossima lezione

Prompt e .zshrc sono ora configurabili con consapevolezza.
Prossimo passo: tmux — sessioni persistenti, workflow con più finestre,
rilevanza diretta per Claude Code su più progetti in parallelo.
