---
date: 2026-06-27
lesson: 0002a-zsh-startup
topic: zsh startup files e gerarchia di configurazione
---

# zsh — Startup e configurazione

## Cosa è stato insegnato

- Login shell vs interattiva: due assi indipendenti, non sinonimi
- Su macOS + WezTerm ogni nuova finestra è login + interattiva
- Gerarchia file: `.zshenv` (sempre) → `.zprofile` (login) → `.zshrc` (interattiva)
- Regola pratica: PATH/env in `.zprofile`, alias/prompt/plugin in `.zshrc`
- `source ~/.zshrc` ricarica la config senza chiudere la shell
- Come leggere il proprio `.zshrc` e classificare le righe già presenti
- Come aggiungere un alias con consapevolezza (non copia-incolla cieco)

## Insight chiave

L'errore più comune è mettere tutto in `.zshrc`. Funziona in uso interattivo
normale, ma rompe PATH in contesti SSH non-interattivi o script automatici.
La distinzione login/interattiva è il modello mentale che previene questo.

## Zona prossimale stimata per la prossima lezione

Lo studente sa ora dove mettere cosa. Il passo successivo è entrare dentro
`.zshrc` per configurare il prompt e la completion — le feature zsh che rendono
il terminale produttivo. Poi tmux.
