# Ai-social

## Walkthrough

Questo repository è pensato come walkthrough pratica per lavorare in modo “agentic” su un codebase usando le **nuove funzioni** disponibili nell’ambiente di esecuzione (lettura/scrittura file, ricerca, comandi di shell, gestione TODO, lint, risorse MCP).

### Obiettivo della walkthrough

- Capire **quali funzioni usare** in base al tipo di task (lettura, ricerca, modifica, esecuzione comandi, verifica).
- Rendere i cambiamenti **verificabili e ripetibili** (prima si osserva, poi si cambia, poi si controlla).
- Tenere il lavoro **tracciabile** (TODO, commit piccoli, messaggi chiari).

## Nuove funzioni (panoramica chiara)

### File & Workspace

- **`LS`**: elenca file/cartelle in una directory (senza dotfiles).
- **`Read`**: legge un file (con offset/limit per file lunghi; supporta anche immagini/PDF).
- **`ApplyPatch`**: modifica file in modo sicuro tramite patch strutturata (aggiunta/aggiornamento file).
- **`Delete`**: elimina un file.

### Ricerca nel codice

- **`Grep`**: cerca stringhe/regex nel contenuto dei file (supporta filtri per glob e tipo file).
- **`Glob`**: trova file tramite pattern (es. `**/*.ts`), utile per scoprire dove intervenire.

### Qualità & diagnostica

- **`ReadLints`**: mostra errori di lint per file o directory (da usare dopo modifiche sostanziali).

### Esecuzione comandi

- **`Shell`**: esegue comandi in bash (git, build, test, install). Evitare processi long-running.

### Gestione del lavoro

- **`TodoWrite`**: crea/aggiorna una lista di task per tenere ordine su attività multi-step.

### Notebook

- **`EditNotebook`**: modifica celle di notebook in modo deterministico (crea/modifica celle, non cancella).

### MCP (risorse esterne configurate)

- **`ListMcpResources`**: elenca risorse disponibili dai server MCP configurati.
- **`FetchMcpResource`**: legge/scarica una risorsa MCP (opzionalmente salvandola su disco).

## Esempio di flusso consigliato (alto livello)

1. **Esplora**: `LS` + `Read` per capire contesto.
2. **Trova punti d’intervento**: `Grep`/`Glob`.
3. **Cambia**: `ApplyPatch`.
4. **Verifica**: `ReadLints` e/o comandi con `Shell` (test/build).
5. **Traccia**: commit piccoli e descrittivi.