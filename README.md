# AI Social Dashboard — Italian Wine Academy

## Panoramica
Dashboard web pensata per supportare la **Italian Wine Academy** nella creazione, gestione e pubblicazione di contenuti social, con flussi **AI-assisted** e integrazione **Make.com**.

## ✅ Completed Work
### 1) Deep Research
Ricerca approfondita su:
- **Italian Wine Academy** (`italianwineacademy.org`)
- **Mamma Jumbo Shrimp** (agenzia madre di comunicazione wine)
- **Stile comunicativo di Stevie Kim**: accessibilità, de-snobificazione, storytelling

### 2) Documentazione prodotta
**Communication Guide**
- Brand identity & valori
- Linee guida di scrittura e tone of voice
- 5 template post (Educational, Course, Testimonial, Behind the Scenes, Quick Fact)
- Strategia social per piattaforma
- Template prompt Gemini

### 3) Dashboard Application
Creato in: `outer-sojourner/dashboard/`

#### Files
| File | Scopo |
| --- | --- |
| `index.html` | Dashboard principale con 5 sezioni |
| `css/styles.css` | Design wine-themed |
| `js/app.js` | Logica applicativa + integrazione Make.com |

#### Funzionalità (già implementate)
- **Post Generator**: selezione template, compilazione form, generazione con Gemini
- **Preview Panel**: preview multi-piattaforma (Instagram / LinkedIn / Facebook)
- **Course Manager**: gestione corsi in arrivo con auto-reminder
- **Template Library**: libreria di template contenuti pre-costruiti
- **Settings**: configurazione webhook Make.com + configurazione Gemini API

#### Funzioni selezionate dallo screenshot (da integrare)
Non posso ricavare l’elenco dallo screenshot perché **l’immagine non è presente in questo repo** e i link Dart incollati nel prompt risultano **protetti** (risposta API: `Unauthorized`).

- **Da inserire qui**: incolla l’elenco delle funzioni o allega lo screenshot nel ticket; appena disponibile, aggiorno questa sezione con i punti esatti.

## 🔧 Next Steps
- Configurare webhook Make.com in **Settings**
- Aggiungere Gemini API (via scenario Make.com)
- Collegare gli account social per la pubblicazione

## Make.com — Webhook Payload (esempio)
```json
{
  "action": "generate",
  "template": "course",
  "prompt": "...",
  "formData": {}
}
```

## 📂 Project Structure
```text
outer-sojourner/dashboard/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```