# Ai-social

## Obiettivo del prodotto
Una **AI Social Dashboard** per gestire in un unico posto ideazione, produzione media (testo/immagini/video), pianificazione e analisi dei contenuti social.

## Sezioni dell’app (information architecture)
- **Auth & Onboarding**: accesso, primo setup, permessi.
- **Connessioni Account**: collegamento canali (IG/FB/TikTok/YouTube/X/LinkedIn), gestione token/permessi.
- **Home / Dashboard**: stato attività, draft in corso, pubblicazioni imminenti, alert.
- **Idee & Brief**: raccolta idee, brief per contenuto/campagna, requisiti e vincoli.
- **Composer (Post Editor)**: scrittura copy, varianti, anteprima per canale, CTA, link, UTM.
- **Media Library**: asset, versioni, tag, formati, resize, diritti/licenze.
- **Brand Voice & Policy**: tono di voce, glossary, claim vietati, compliance, prompt template.
- **Calendario / Scheduler**: pianificazione, code di pubblicazione, finestre orarie consigliate.
- **Campaigns**: raggruppamento contenuti, obiettivi, budget, tag.
- **Analytics & Reporting**: metriche, insight, benchmark, export report.
- **Inbox / Community**: commenti/DM (se previsto), moderazione, risposte suggerite.
- **Impostazioni**: team/ruoli, integrazioni, billing, audit log.

## User flows (percorsi utente)
- **F1 — Onboarding**: login → scelta workspace → (opz.) definizione brand voice → pronto.
- **F2 — Connessione canale**: impostazioni → collega account → grant permessi → verifica.
- **F3 — Creazione contenuto**: idea/brief → generazione copy/media → revisione → draft.
- **F4 — Approva & pianifica**: draft → approvazione → scelta orario → schedula.
- **F5 — Pubblica & monitora**: publish/schedule → raccolta metriche → insight → iterazione.
- **F6 — Report**: selezione periodo/campagna → genera report → export/condivisione.
- **F7 — Community** (se attivo): inbox → moderazione → risposta → tracking esiti.

## Mappa funzioni → sezione app → flow
> Nota: qui “funzione” = **capability** del prodotto (utile come checklist di implementazione).

| Funzione (capability) | Sezione app | Flow principali |
| --- | --- | --- |
| Autenticazione e gestione sessione | Auth & Onboarding | F1 |
| Creazione workspace e ruoli (RBAC) | Impostazioni | F1 |
| Connessione account social (OAuth / token) | Connessioni Account | F2 |
| Verifica permessi e health check connessione | Connessioni Account | F2 |
| Creazione idea e brief strutturato | Idee & Brief | F3 |
| Generazione copy (caption) da brief | Composer | F3 |
| Varianti di copy per canale (tone/length) | Composer / Brand Voice & Policy | F3 |
| Generazione hashtag e CTA | Composer | F3 |
| Traduzione/localizzazione copy | Composer | F3 |
| Controlli policy/compliance (claim vietati) | Brand Voice & Policy | F3, F4 |
| Generazione prompt immagine da brief | Composer / Media Library | F3 |
| Generazione immagini (con versioning) | Media Library | F3 |
| Generazione script video + storyboard | Media Library | F3 |
| Generazione video / short (opz.) | Media Library | F3 |
| Resize/crop per formati canale | Media Library | F3, F4 |
| Anteprima post per canale | Composer | F3, F4 |
| Workflow approvazione (draft → approved) | Home / Composer | F4 |
| Suggerimento “best time to post” | Calendario / Scheduler | F4 |
| Pianificazione (calendar + queue) | Calendario / Scheduler | F4 |
| Pubblicazione immediata (se supportata) | Calendario / Scheduler | F5 |
| Gestione errori publish + retry | Calendario / Scheduler | F5 |
| Ingestion analytics per canale | Analytics & Reporting | F5 |
| Insight automatici (what worked/why) | Analytics & Reporting | F5 |
| Report (PDF/CSV) per periodo/campagna | Analytics & Reporting | F6 |
| Tagging e tracking campagne | Campaigns | F3, F6 |
| UTM builder e link tracking | Composer | F3, F5 |
| Inbox commenti/DM + moderazione (se previsto) | Inbox / Community | F7 |
| Risposte suggerite con brand voice | Inbox / Community / Brand Voice & Policy | F7 |
| Audit log attività (chi ha fatto cosa) | Impostazioni | F1, F4, F5 |
